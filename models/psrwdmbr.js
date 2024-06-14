// Rewards Member File

module.exports = (sequelize, Sequelize) => {
  const psrwdmbr = sequelize.define("psrwdmbr", {
    psrwmuid: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: 'unique_key'
      // Rewards Member UID
    },
    psrwmrid: {
      type: Sequelize.STRING(50),
      // Rewards Referer UID
    },
    psrwmter: {
      type: Sequelize.STRING(10),
      // Rewards Membership Tier
    },
    psrwmbnm: {
      type: Sequelize.STRING(150),
      allowNull: false,
      // Rewards Member Name
    },
    psrwmphn: {
      type: Sequelize.STRING(255),
      allowNull: false,
      // Rewards Member Phone
    },
    psrwmeml: {
      type: Sequelize.STRING(255),
      allowNull: false,
      // Rewards Member Email Address
    },
    psrwluid: {
      type: Sequelize.STRING(255),
      allowNull: false,
      // Limau Member ID
    },
    psrwpuid: {
      type: Sequelize.STRING(255),
      allowNull: false,
      // i2GO User ID
    },
    psrwduid: {
      type: Sequelize.STRING(255)
      // Damoov User ID
    },
    psrwcbal: {
      type: Sequelize.DECIMAL(15, 2)
      // Current Balance
    },
    psrwcupd: {
      type: Sequelize.DATE
      // Last Balance Update
    },
    psrwmsts: {
      type: Sequelize.STRING(10)
      // Rewards Member Status (Gencode - USRSTS)
    },
    psrwmstd: {
      type: Sequelize.DATE
      // Rewards Member Status Date
    },
    pswrrsts: {
      type: Sequelize.STRING(1)
      // Register Status (General Code - YESORNO)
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
            'psrwmuid'
          ]
        }
      },
      indexes: [
        {
          unique: true,
          fields: ['psrwmuid']
        }
      ]
    });

  return psrwdmbr;
};