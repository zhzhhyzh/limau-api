// Member Referral File

module.exports = (sequelize, Sequelize) => {
  const psmbrref = sequelize.define("psmbrref", {
    psmbruid: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Member ID
    },
    psmbrrmi: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Referrer Member ID
    },
    psrefdat: {
      type: Sequelize.DATE,
      defaultValue: new Date()
      // Refer Date
    },
    psrefsts: {
      type: Sequelize.STRING(1),
      allowNull: false
      // Refer Status (YESORNO)
    },
    psrefstd: {
      type: Sequelize.DATE,
      // Refer Status Date
    },
    psreftf1: {
      type: Sequelize.STRING(255),
      defaultValue: ""
      // Referer Transaction Reference 1 (Referee)
    },
    psreftf2: {
      type: Sequelize.STRING(255),
      defaultValue: ""
      // Referer Transaction Reference 2 (Referrer)
    }
  }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['psmbruid', 'psmbrrmi']
        }
      ]
    });

  return psmbrref;
};