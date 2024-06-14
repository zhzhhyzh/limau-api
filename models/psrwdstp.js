// Rewards Drive Safe Tier Parameter
module.exports = (sequelize, Sequelize) => {
    const psrwdstp = sequelize.define("psrwdstp", {
      psstpscr: {
        type: Sequelize.STRING(10),
        allowNull: false,
        // unique: 'unique_key'
        // Driving Score
      },
      psstpcrr: {
        // type: Sequelize.DECIMAL(5, 5),
        type: Sequelize.INTEGER(),
        allowNull: false,
        default:0,
        // Credit Rate
      },
      psstpdsc: {
        type: Sequelize.STRING(255),
        allowNull: false
        // Badge Description
      },
      psstplds: {
        type: Sequelize.STRING(255),
        defaultValue: ""
        // Badge Local Description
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
            unique: true,
            fields: [
              'psstpscr'
            ]
          }
        ]
      });
  
    return psrwdstp;
  };
  