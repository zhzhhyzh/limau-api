// Member Notification Subscription List

module.exports = (sequelize, Sequelize) => {
    const psmbrnts = sequelize.define("psmbrnts", {
      psmbruid: {
        type: Sequelize.STRING(25),
        allowNull: false,
        unique: 'unique_key'
        // Member UID
      },
      psnotgrp: {
        type: Sequelize.STRING(10),
        allowNull: false
        // Notification Group
      },
      // psntsind: {
      //   type: Sequelize.STRING(1),
      //   defaultValue:"Y",
      //   // Subscribed? (YESORNO)
      // },
      crtuser: {
        type: Sequelize.STRING(255)
        // Creation User
      },
      mntuser: {
        type: Sequelize.STRING(255)
        // Maintenance User
      }
    }, { freezeTableName: true },
      {
        uniqueKeys: {
          unique_key: {
              fields: [
                  // 'psmbruid'
              ]
          }
        },
        indexes: [
          {
            unique: true,
            fields: []
          }
        ]
      });
  
    return psmbrnts;
  };