'use strict';

module.exports = {

    async up(queryInterface, Sequelize) {

        await queryInterface.createTable(
            'user_password_reset_tokens',
            {
                userId: {
                    type: Sequelize.CHAR(36),
                    allowNull: false,
                    primaryKey: true,
                    references: {
                        model: 'users',
                        key: 'id'
                    },
                    onUpdate: 'CASCADE',
                    onDelete: 'CASCADE'
                },

                tokenHash: {
                    type: Sequelize.CHAR(64),
                    allowNull: false,
                    unique: true
                },

                passwordHashAtRequest: {
                    type: Sequelize.STRING(255),
                    allowNull: false
                },

                emailAtRequest: {
                    type: Sequelize.STRING(320),
                    allowNull: false
                },

                createdAt: {
                    type: Sequelize.DATE,
                    allowNull: false,
                    defaultValue: Sequelize.literal(
                        'CURRENT_TIMESTAMP'
                    )
                },

                expiresAt: {
                    type: Sequelize.DATE,
                    allowNull: false
                }
            },
            { engine: 'InnoDB' }
        );
    },

    async down(queryInterface) {

        await queryInterface.dropTable(
            'user_password_reset_tokens'
        );
    }
};