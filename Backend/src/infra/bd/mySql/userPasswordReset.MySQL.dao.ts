import type { Pool, RowDataPacket } from 'mysql2/promise';
import { connection } from '../../../util/connection';
import { PasswordResetDAOInterface } from '../../../domain/interfaces/PasswordResetDAOInterface';

export class UserPasswordResetDAOMySQL implements PasswordResetDAOInterface {
    constructor(private pool: Pool = connection) {}

    async issue(email: string, tokenHash: string): Promise<{ email: string } | null> {
        const db = await this.pool.getConnection();
        try {

            await db.beginTransaction();

            const [users] = await db.execute<RowDataPacket[]>(
                `SELECT id, email, hashPassword
                 FROM users
                 WHERE email = ?
                 FOR UPDATE`,
                [email]
            );
            const user = users[0];
            if (!user) {
                await db.rollback();
                return null;
            }
            await db.execute(
                `INSERT INTO user_password_reset_tokens
                (
                    userId,
                    tokenHash,
                    passwordHashAtRequest,
                    emailAtRequest,
                    createdAt,
                    expiresAt
                )
                VALUES (
                    ?, ?, ?, ?,
                    CURRENT_TIMESTAMP,
                    DATE_ADD(CURRENT_TIMESTAMP, INTERVAL 15 MINUTE)
                )
                ON DUPLICATE KEY UPDATE
                    tokenHash = VALUES(tokenHash),
                    passwordHashAtRequest = VALUES(passwordHashAtRequest),
                    emailAtRequest = VALUES(emailAtRequest),
                    createdAt = VALUES(createdAt),
                    expiresAt = VALUES(expiresAt)`,
                [
                    user.id,
                    tokenHash,
                    user.hashPassword,
                    user.email
                ]
            );

            await db.commit();
            return { email: user.email };
        } catch (error) {
            await db.rollback();
            throw error;
        } finally {
            db.release();
        }
    }
    async discard(tokenHash: string): Promise<void> {

        await this.pool.execute(
            `DELETE FROM user_password_reset_tokens
             WHERE tokenHash = ?`,
            [tokenHash]
        );
    }
    async consume(tokenHash: string,passwordHash: string): Promise<boolean> {
        const db = await this.pool.getConnection();
        try {

            await db.beginTransaction();

            const [candidates] =
                await db.execute<RowDataPacket[]>(
                    `SELECT userId
                     FROM user_password_reset_tokens
                     WHERE tokenHash = ?`,
                    [tokenHash]
                );

            if (!candidates[0]) {
                await db.rollback();
                return false;
            }

            const userId = candidates[0].userId;

            const [users] = await db.execute<RowDataPacket[]>(
                `SELECT email, hashPassword
                 FROM users
                 WHERE id = ?
                 FOR UPDATE`,
                [userId]
            );

            const [tokens] = await db.execute<RowDataPacket[]>(
                `SELECT passwordHashAtRequest, emailAtRequest
                 FROM user_password_reset_tokens
                 WHERE userId = ?
                 AND tokenHash = ?
                 AND expiresAt > CURRENT_TIMESTAMP
                 FOR UPDATE`,
                [userId, tokenHash]
            );

            const user = users[0];
            const token = tokens[0];

            if (
                !user ||
                !token ||
                token.passwordHashAtRequest !== user.hashPassword ||
                token.emailAtRequest !== user.email
            ) {
                await db.rollback();
                return false;
            }
            await db.execute(
                'UPDATE users SET hashPassword = ? WHERE id = ?',
                [passwordHash, userId]
            );
            await db.execute(
                'DELETE FROM user_password_reset_tokens WHERE userId = ?',
                [userId]
            );
            await db.execute(
                'DELETE FROM user_refresh_tokens WHERE userId = ?',
                [userId]
            );
            await db.commit();
            return true;
        } catch (error) {
            await db.rollback();
            throw error;
        } finally {
            db.release();
        }
    }
}