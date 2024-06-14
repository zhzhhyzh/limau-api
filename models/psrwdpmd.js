// Rewards Policy Main Driver File (History)

module.exports = (sequelize, Sequelize) => {
  const psrwdpmd = sequelize.define("psrwdpmd", {
    psrwmuid: {
      type: Sequelize.STRING(50),
      allowNull: false,
      // Rewards Member UID
    },
    psrwpoid: {
      type: Sequelize.STRING(100),
      allowNull: false
      // Policy UID
    },
    pspmdtyp: {
      type: Sequelize.STRING(10),
      defaultValue: "MD"
      // Driver Type (PMDTYP: MD - Main Driver, AD - Additional Driver)
    },
    pspmdfdt: {
      type: Sequelize.DATE,
      defaultValue: new Date()
      // Main Driver From Date
    },
    pspmdedt: {
      type: Sequelize.DATE
      // Main Drive To Date
    }
  }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['psrwmuid', 'psrwpoid']
        }
      ]
    });

  return psrwdpmd;
};