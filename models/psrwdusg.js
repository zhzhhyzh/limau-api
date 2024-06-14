// Rewards Policy Usage

module.exports = (sequelize, Sequelize) => {
  const psrwdusg = sequelize.define("psrwdusg", {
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
    psusgmin: {
      type: Sequelize.INTEGER,
      defaultValue: 0
      // Usage in Minutes
    },
    psusgdat: {
      type: Sequelize.DATE
      // Usage Date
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

  return psrwdusg;
};