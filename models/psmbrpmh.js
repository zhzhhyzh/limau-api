// Member Permission Setting History

module.exports = (sequelize, Sequelize) => {
  const psmbrpmh = sequelize.define(
    "psmbrpmh",
    {
      psmbruid: {
        type: Sequelize.STRING(25),
        allowNull: false,
        // Member UID
      },
      pspmstyp: {
        type: Sequelize.STRING(25),
        allowNull: false,
        // Permission Type ( Gencode - PMSTYPE )
      },
      pspmsval: {
        type: Sequelize.STRING(1),
        allowNull: false,
        // Permission Value
      },
      pspmsdat: {
        type: Sequelize.DATE,
        defaultValue: new Date(),
        // Change Date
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
          fields: ['psmbruid'],
        },
      ],
    }
  );

  return psmbrpmh;
};
