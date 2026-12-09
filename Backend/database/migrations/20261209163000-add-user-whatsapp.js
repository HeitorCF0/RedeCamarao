'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const columns = await queryInterface.describeTable('users');

    if (!Object.prototype.hasOwnProperty.call(columns, 'whatsapp')) {
      await queryInterface.addColumn('users', 'whatsapp', {
        type: Sequelize.STRING(20),
        allowNull: true,
        defaultValue: null
      });
    }
  },

  async down(queryInterface) {
    const columns = await queryInterface.describeTable('users');

    if (Object.prototype.hasOwnProperty.call(columns, 'whatsapp')) {
      await queryInterface.removeColumn('users', 'whatsapp');
    }
  }
};
