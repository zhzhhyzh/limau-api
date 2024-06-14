// Member Permission Settings

module.exports = (sequelize, Sequelize) => {
  const psmbrpms = sequelize.define(
    "psmbrpms",
    {
      psmbruid: {
        type: Sequelize.STRING(25),
        allowNull: false,
        unique: "unique_key",
        // Member UID
      },
      pspmsnot: {
        type: Sequelize.STRING(1),
        allowNull: false,
        defaultValue: "Y",
        // Notification Permission
      },
      pspmsmkt: {
        type: Sequelize.STRING(1),
        defaultValue: "Y",
        //  Receive Marketing Notification
      },
      pspmscoc: {
        type: Sequelize.STRING(1),
        defaultValue: "Y",
        // Receive Coaching Notification
      },
      pspmswth: {
        type: Sequelize.STRING(1),
        defaultValue: "Y",
        // Receiver Weather Notification
      },
      pspmsmot: {
        type: Sequelize.STRING(1),
        defaultValue: "Y",
        // Motion Permission
      },
      pspmsloc: {
        type: Sequelize.STRING(1),
        defaultValue: "Y",
        // Location Permission
      },
      pspmsact: {
        type: Sequelize.STRING(1),
        defaultValue: "Y",
        // Background Permission
      },

      pspmsbto: {
        type: Sequelize.STRING(1),
        defaultValue: "Y",
        // Battery Optimization Permission
      },

      pspmsblt: {
        type: Sequelize.STRING(1),
        defaultValue: "Y",
        // Bluetooth Permission
      },
      pspmsacg: {
        type: Sequelize.STRING(1),
        defaultValue: "Y",
        // Activity Recognition Permission
      },
      crtuser: {
        type: Sequelize.STRING(255),
        // Creation User
      },
      mntuser: {
        type: Sequelize.STRING(255),
        // Maintenance User
      },
    },
    { freezeTableName: true },
    {
      uniqueKeys: {
        unique_key: {
          fields: [
            // 'psmbruid'
          ],
        },
      },
      indexes: [
        {
          unique: true,
          fields: [],
        },
      ],
    }
  );

  return psmbrpms;
};
