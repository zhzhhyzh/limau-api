// Product Credits Priority

module.exports = (sequelize, Sequelize) => {
  const psrwdcrp = sequelize.define(
    "psrwdcrp",
    {
      psprdcde: {
        type: Sequelize.STRING(10),
        allowNull: false,
        // Product Code
      },
      pspprsqn: {
        type: Sequelize.INTEGER,
        allowNull: false,
        // Sequence Number
      },
      crtuser: {
        type: Sequelize.STRING(255),
        // Creation User
      },
      mntuser: {
        type: Sequelize.STRING(255),
        // Maintenance User
      },
    },
    { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['psprdcde'],
        },
      ],
    }
  );

  return psrwdcrp;
};
