// Rewards Policy File

module.exports = (sequelize, Sequelize) => {
  const psrwdpol = sequelize.define("psrwdpol", {
    psrwmuid: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: 'unique_key'
      // Rewards Member UID
    },
    psrwpoid: {
      type: Sequelize.STRING(100),
      allowNull: false
      // Policy UID -- i2Go
    },
    psrwpvid: {
      type: Sequelize.STRING(100),
      allowNull: false
      // Policy Version UID -- i2Go
    },
    psrwpref: {
      type: Sequelize.STRING(255),
      allowNull: false,
      // Rewards Policy Reference
    },
    psrwpnum: {
      type: Sequelize.STRING(255),
      allowNull: false,
      // Policy Number -- i2Go
    },
    psrwduid: {
      type: Sequelize.STRING(50),
      allowNull: false,
      // Main Driver UID -- i2Go
    },
    psrwhoid: {
      type: Sequelize.STRING(50),
      allowNull: false,
      // Policy Holder UID -- i2Go
    },
    psrwaveh: {
      type: Sequelize.STRING(50),
      allowNull: false,
      // Vehicle Number
    },
    psrwachn: {
      type: Sequelize.STRING(100),
      allowNull: false,
      // Vehicle Chassis Number
    },
    psrwptyp: {
      type: Sequelize.STRING(10),
      allowNull: false,
      // Policy Type (General Code - POLTYPE: MINS - Motor Insurance)
    },
    psrwpsts: {
      type: Sequelize.STRING(10),
      allowNull: false,
      defaultValue: 'A',
      // Policy Status (General Code - STATUS, A - Active, E - Expired, C - Cancelled)
    },
    psrwpstd: {
      type: Sequelize.DATE,
      defaultValue: new Date(),
      // Policy Status Date
    },
    psrwpefd: {
      type: Sequelize.DATE,
      defaultValue: new Date(),
      // Policy Effective Date
    },
    psrwpexd: {
      type: Sequelize.DATE,
      defaultValue: new Date(),
      // Policy Expiry Date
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

  return psrwdpol;
};