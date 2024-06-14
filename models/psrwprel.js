//  Rewards Promo Code Eligibility

module.exports = (sequelize, Sequelize) => {
  const psrwprel = sequelize.define("psrwprel", {
    psprccde: {
      type: Sequelize.STRING(50),
      allowNull: false,
      // unique: 'unique_key'
      // Promo Code
    },
    psrwtrmt: {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: false,
      //Tier Amount
    },
    psrwtrpt: {
      type: Sequelize.STRING(10),
      allowNull: false,
      //Premo Type (PRMTYPE: P- Percentage, F - Fixed Amount)
    },
    psrwtrpv: {
      type: Sequelize.STRING(10),
      allowNull: false,
      //Promo Value
    },
    psrwtrcv: {
      type: Sequelize.DECIMAL(15, 2),
      //Capped Value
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
      indexes: [
        {
          fields: [
            'psprccde'
          ]
        }
      ]
    });

  return psrwprel;
};
