// Rewards Referral Transaction Log

module.exports = (sequelize, Sequelize) => {
  const psrwdrtl = sequelize.define("psrwdrtl", {
    pstrxref: {
      type: Sequelize.STRING(50),
      allowNull: false,
      // Transaction Reference
    },
    pstrxtyp: {
      type: Sequelize.STRING(10),
      allowNull: false
      // Transaction Type (EN - Earned, UN - Unearn)
    },
    psrtlref: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Referer UID
    },
    psrtlrfe: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Referee UID
    },
    psrtldat: {
      type: Sequelize.DATE,
      defaultValue: new Date()
      // Referred Date
    },
    psrtlcmp: {
      type: Sequelize.STRING(1),
      defaultValue: "N"
      // Referral Completed ? Y - Yes, N - No
    },
    psrtlcmd: {
      type: Sequelize.DATE,
      // Referral Complete Date Time
    }
  }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: [
            'psrtlref', 'psrtlrfe'
          ]
        }
      ]
    });

  return psrwdrtl;
};
