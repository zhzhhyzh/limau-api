// Rewards Account File

module.exports = (sequelize, Sequelize) => {
  const psrwdacn = sequelize.define("psrwdacn", {
    psrwmuid: {
      type: Sequelize.STRING(50),
      allowNull: false,
      // Account Holder UID
    },
    // psrwduid: {
    //   type: Sequelize.STRING(50),
    //   allowNull: false
    //   // Main Driver UID
    // },
    // psrwpuid: {
    //   type: Sequelize.STRING(50),
    //   allowNull: false,
    //   // Purchaser UID
    // },
    psrwpoid: {
      type: Sequelize.STRING(100),
      // allowNull: false,
      // Policy UID
    },
    // psrwaveh: {
    //   type: Sequelize.STRING(50),
    //   allowNull: false,
    //   defaultValue:'NA',
    //   // Vehicle Number
    // },
    // psrwachn: {
    //   type: Sequelize.STRING(100),
    //   allowNull: false,
    //   // Vehicle Chasis Number
    // },
    psrwaccn: {
      type: Sequelize.STRING(100),
      unique: 'unique_key'

      // Account Number
    },
    psrwpacn: {
      type: Sequelize.STRING(100),
      // Parent Account Number
    },
    psrwactp: {
      type: Sequelize.STRING(10),
      allowNull: false,
      defaultValue: 'M',
      // Account Type (General Code - RACTYP, M - Main Account, S - Sub Account)
    },
    psrwaprd: {
      type: Sequelize.STRING(10),
      allowNull: false,
      // Account Product
    },
    psrwacbl: {
      type: Sequelize.DECIMAL(15, 2)
      // Account Current Balance (Earned)
    },
    psrwaubl: {
      type: Sequelize.DECIMAL(15, 2)
      // Account Current Unearned Balance
    },
    psrwacup: {
      type: Sequelize.DATE,
      defaultValue: new Date(),
      // Last Balance Update
    },
    psrwasts: {
      type: Sequelize.STRING(10),
      allowNull: false,
      defaultValue: 'A',
      // Accoount Status (General Code - STATUS, A - Active, E - Expired, C - Cancelled)
    },
    psrwastd: {
      type: Sequelize.DATE,
      defaultValue: new Date(),
      // Account Status Date
    },
    psrwacbc: {
      type: Sequelize.DECIMAL(15, 2)
      // Cashable Balance
    },
    psrwacbn: {
      type: Sequelize.DECIMAL(15, 2)
      // Non-Cashable Balance
    },
    psrwalpd:{
      type: Sequelize.DATE
      // Last Processing Date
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
      uniqueKeys: {
        unique_key: {
          fields: [
            'psrwaccn'
          ]
        }
      },
      indexes: [
        {
          unique: true,
          fields: ['psrwaccn']
        }
      ]
    });

  return psrwdacn;
};