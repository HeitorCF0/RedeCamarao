'use strict';

module.exports = {

    async up(queryInterface, Sequelize) {

        const existingTables = await queryInterface.showAllTables();

        if (existingTables.some(table =>
            String(table).toLowerCase() !== 'sequelizemeta'
        )) {
            throw new Error('Use um banco vazio para a migration inicial.');
        }

        const options = {
            engine: 'InnoDB',
            charset: 'utf8mb4',
            collate: 'utf8mb4_general_ci'
        };

        // Tabela de usuários
        await queryInterface.createTable('users', {

            id: {
                type: Sequelize.CHAR(36),
                allowNull: false,
                primaryKey: true
            },

            name: {
                type: Sequelize.STRING(255),
                allowNull: false
            },

            email: {
                type: Sequelize.STRING(320),
                allowNull: false,
                unique: true
            },

            hashPassword: {
                type: Sequelize.STRING(255),
                allowNull: false
            },

            CPF_CNPJ: {
                type: Sequelize.CHAR(14),
                allowNull: false
            },

            user_type: {
                type: Sequelize.ENUM('PRODUCER', 'BUYER'),
                allowNull: false
            },

            description: {
                type: Sequelize.STRING(2000),
                allowNull: true,
                defaultValue: null
            },

            location: {
                type: Sequelize.STRING(255),
                allowNull: true,
                defaultValue: null
            },

            phone: {
                type: Sequelize.STRING(20),
                allowNull: true,
                defaultValue: null
            },

            whatsapp: {
                type: Sequelize.STRING(20),
                allowNull: true,
                defaultValue: null
            },

            businessHours: {
                type: Sequelize.STRING(255),
                allowNull: true,
                defaultValue: null
            },

            createdAt: {
                type: 'TIMESTAMP',
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },

            updatedAt: {
                type: 'TIMESTAMP',
                allowNull: true,
                defaultValue: Sequelize.literal(
                    'CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'
                )
            }

        }, options);


        // Tabela de recuperação de senha dos usuários
        await queryInterface.createTable('user_password_reset_tokens', {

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
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },

            expiresAt: {
                type: Sequelize.DATE,
                allowNull: false
            }

        }, options);


        // Tabela de refresh tokens dos usuários
        await queryInterface.createTable('user_refresh_tokens', {

            id: {
                type: Sequelize.CHAR(36),
                allowNull: false,
                primaryKey: true
            },

            userId: {
                type: Sequelize.CHAR(36),
                allowNull: false,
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

            createdAt: {
                type: 'TIMESTAMP',
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },

            expiresAt: {
                type: Sequelize.DATE,
                allowNull: false
            },

            revokedAt: {
                type: Sequelize.DATE,
                allowNull: true,
                defaultValue: null
            }

        }, options);


        // Tabela de ofertas
        await queryInterface.createTable('offers', {

            id: {
                type: Sequelize.CHAR(36),
                allowNull: false,
                primaryKey: true
            },

            userId: {
                type: Sequelize.CHAR(36),
                allowNull: false,
                references: {
                    model: 'users',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },

            title: {
                type: Sequelize.STRING(255),
                allowNull: false
            },

            description: {
                type: Sequelize.STRING(1000),
                allowNull: false,
                defaultValue: ''
            },

            type: {
                type: Sequelize.STRING(255),
                allowNull: true,
                defaultValue: null
            },

            size: {
                type: Sequelize.STRING(255),
                allowNull: false
            },

            price: {
                type: Sequelize.DECIMAL(10, 2),
                allowNull: false
            },

            weight: {
                type: Sequelize.DECIMAL(10, 2),
                allowNull: false,
                defaultValue: 0
            },

            max_quantity: {
                type: Sequelize.DECIMAL(10, 2),
                allowNull: false
            },

            min_quantity: {
                type: Sequelize.DECIMAL(10, 2),
                allowNull: false,
                defaultValue: 0
            },

            location: {
                type: Sequelize.STRING(255),
                allowNull: false
            },

            start_availability_date: {
                type: Sequelize.DATEONLY,
                allowNull: false
            },

            end_availability_date: {
                type: Sequelize.DATEONLY,
                allowNull: false
            },

            status: {
                type: Sequelize.ENUM(
                    'ATIVO',
                    'PAUSADO',
                    'VENDIDO',
                    'CANCELADO',
                    'EXPIRADO'
                ),
                allowNull: false
            },

            createdAt: {
                type: 'TIMESTAMP',
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },

            updatedAt: {
                type: 'TIMESTAMP',
                allowNull: false,
                defaultValue: Sequelize.literal(
                    'CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'
                )
            }

        }, options);


        // Tabela de fotos das ofertas
        await queryInterface.createTable('offerPhotos', {

            id: {
                type: Sequelize.CHAR(36),
                allowNull: false,
                primaryKey: true
            },

            offerId: {
                type: Sequelize.CHAR(36),
                allowNull: false,
                references: {
                    model: 'offers',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },

            imageUrl: {
                type: Sequelize.STRING(2048),
                allowNull: false
            },

            description: {
                type: Sequelize.STRING(500),
                allowNull: false,
                defaultValue: ''
            }

        }, options);


        // Tabela de administradores
        await queryInterface.createTable('administrators', {

            id: {
                type: Sequelize.CHAR(36),
                allowNull: false,
                primaryKey: true
            },

            name: {
                type: Sequelize.STRING(255),
                allowNull: false
            },

            email: {
                type: Sequelize.STRING(320),
                allowNull: false,
                unique: true
            },

            hashPassword: {
                type: Sequelize.STRING(255),
                allowNull: false
            },

            role: {
                type: Sequelize.STRING(50),
                allowNull: false
            },

            active: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: true
            },

            createdAt: {
                type: 'TIMESTAMP',
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },

            profilePicture: {
                type: Sequelize.STRING(2048),
                allowNull: true,
                defaultValue: null
            }

        }, options);


        // Tabela de refresh tokens dos administradores
        await queryInterface.createTable('refresh_tokens', {

            id: {
                type: Sequelize.CHAR(36),
                allowNull: false,
                primaryKey: true
            },

            adminId: {
                type: Sequelize.CHAR(36),
                allowNull: false,
                references: {
                    model: 'administrators',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },

            tokenHash: {
                type: Sequelize.STRING(281),
                allowNull: false
            },

            createdAt: {
                type: 'TIMESTAMP',
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },

            expiresAt: {
                type: Sequelize.DATE,
                allowNull: false
            },

            revokedAt: {
                type: Sequelize.DATE,
                allowNull: true,
                defaultValue: null
            }

        }, options);


        // Tabela de recuperação de senha dos administradores
        await queryInterface.createTable('password_reset_tokens', {

            adminId: {
                type: Sequelize.CHAR(36),
                allowNull: false,
                primaryKey: true,
                references: {
                    model: 'administrators',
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
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },

            expiresAt: {
                type: Sequelize.DATE,
                allowNull: false
            }

        }, options);


        // Tabela de controle de requisições
        await queryInterface.createTable('rate_limit_buckets', {

            bucket_key: {
                type: Sequelize.CHAR(64),
                allowNull: false,
                primaryKey: true
            },

            tokens: {
                type: Sequelize.DOUBLE,
                allowNull: false
            },

            updated_at_ms: {
                type: Sequelize.BIGINT,
                allowNull: false
            },

            expires_at_ms: {
                type: Sequelize.BIGINT,
                allowNull: false
            }

        }, options);


        await queryInterface.addIndex(
            'rate_limit_buckets',
            ['expires_at_ms'],
            {
                name: 'rate_limit_buckets_expires_at_ms_idx'
            }
        );
    },


    async down(queryInterface) {

        await queryInterface.dropTable('rate_limit_buckets');

        await queryInterface.dropTable('password_reset_tokens');

        await queryInterface.dropTable('refresh_tokens');

        await queryInterface.dropTable('administrators');

        await queryInterface.dropTable('offerPhotos');

        await queryInterface.dropTable('offers');

        await queryInterface.dropTable('user_refresh_tokens');

        await queryInterface.dropTable('user_password_reset_tokens');

        await queryInterface.dropTable('users');
    }
};