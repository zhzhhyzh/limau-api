// Email Leads Detail

module.exports = (sequelize, Sequelize) => {
  const psemldtl = sequelize.define(
    "psemldtl",
    {
      psemladr: {
        type: Sequelize.STRING(100),
        allowNull: false,
        // Email Address
      },
      psemlsts: {
        type: Sequelize.STRING(1),
        allowNull: false,
        // Email Status (YESORNO)
      },
      psemlstd: {
        type: Sequelize.DATE,
        defaultValue: new Date(),
        // Email Status Date
      },
      psemlamb: {
        type: Sequelize.STRING(1),
        // defaultValue: "1"
        allowNull: false,
        // Application Member Indicator (YESORNO)
      },
      psemlmbn: {
        type: Sequelize.STRING(255),
        // defaultValue: ""
        // Member Name
      },
    },
    { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ["psemladr"],
        },
      ],
    }
  );

  return psemldtl;
};
