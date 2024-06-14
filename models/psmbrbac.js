// Rewards Policy File

module.exports = (sequelize, Sequelize) => {
  const psmbrbac = sequelize.define("psmbrbac", {
    psbacuid: {
      type: Sequelize.STRING(150),
      allowNull: false,
      // Bank Account UID
    },
    psbacmid: {
      type: Sequelize.STRING(25),
      allowNull: false
      // Member UID
    },
    psbaccde: {
      type: Sequelize.STRING(10),
      allowNull: false,
      // Bank Code
    },
    psbacacn: {
      type: Sequelize.STRING(50),
      allowNull: false,
      // Bank Account Number
    },
    psbacnme: {
      type: Sequelize.STRING(255),
      allowNull: false,
      // Bank Account Holder Name
    },
    psbacidn: {
      type: Sequelize.STRING(255),
      allowNull: false,
      // Bank Account Holder ID Number
    },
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
      indexes: [
        {
          unique: true,
          fields: ['psbacuid', 'psbacmid']
        }
      ]
    });

  return psmbrbac;
};