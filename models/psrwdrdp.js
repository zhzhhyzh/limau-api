//  Rewards Member Credits Earmark 

module.exports = (sequelize, Sequelize) => {
  const psrwdrdp = sequelize.define("psrwdrdp", {
    psrwmuid: {
      type: Sequelize.STRING(50),
      allowNull: false,
      // Rewards Member UID
    },
    psrdpoid: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Order ID
    },
    psrdpref: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Earnmark Reference
    },
    psrdpamt: {
      type: Sequelize.DECIMAL(15, 2),
      // Redemption Amount
    },
    psrdpsts: {
      type: Sequelize.STRING(10),
      defaultValue: "PEN",
      // Redemption Status
    },
    psrdpstd: {
      type: Sequelize.DATE,
      defaultValue: new Date()
      // Redemption Status Date
    },
    psrdpdat: {
      type: Sequelize.DATE,
      defaultValue: new Date()
      // Redemption Date
    },
    psrdptrf: {
      type: Sequelize.STRING(255),
      defaultValue: ""
      // Redemption Transaction Reference
    }
  }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: [
            'psrwmuid', 'psrdpoid'
          ]
        }
      ]
    });

  return psrwdrdp;
};
