// Function Code Parameter

module.exports = (sequelize, Sequelize) => {
  const psmbrstp = sequelize.define("psmbrstp", {
    psmbruid: {
      type: Sequelize.STRING(25),
      allowNull: false
      // Member ID
    },
    psmbrsdt: {
      type: Sequelize.DATE,
      allowNull: false
      // Date
    },
    psmbrstp: {
      type: Sequelize.INTEGER
      // Member Step
    },
    psmbrlsd: {
      type: Sequelize.DATE,
      allowNull: false
      // Last Sync Date
    }
  }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['psmbruid']
        }
      ]
    });

  return psmbrstp;
};