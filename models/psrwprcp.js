//  Rewards Promo Code

module.exports = (sequelize, Sequelize) => {
  const psrwprcp = sequelize.define("psrwprcp", {
    psprccde: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: 'unique_key'
      // Promo Code
    },
    psprcdsc: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Promo Code Description
    },
    psprclds: {
      type: Sequelize.STRING(255),
      // Promo Code Local Description
    },
    psprcefd: {
      type: Sequelize.DATE,
      allowNull: false,
      //Effective Date
    },
    psprcexp: {
      type: Sequelize.DATE,
      // allowNull: false,
      //Expiry Date
    },
    psprcaud: {
      type: Sequelize.STRING(10),
      allowNull: false,
      default: "N",
      //Reward Audience(RWDAUD: A-All, N-New Customer, E-Existing Customer)
    },
    psprcmpa: {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: false,
      default: 0,
      //Minimum Premium Account
    },
    // psprcxpa:{
    //   type: Sequelize.DECIMAL(15,2),
    //   default: 0,
    //   allowNull: false,
    //   //Maximum Premium Account
    // },
    psprcrld: {
      type: Sequelize.INTEGER,
      //Redemption Limit COde daily(FREQ)
    },
    psprcrlm: {
      type: Sequelize.INTEGER,
      //Redemption Limit COde Monthly(FREQ)
    },
    psprcrlt: {
      type: Sequelize.INTEGER,
      //Redemption Limit COde total(FREQ)
    },
    psprcrla: {
      type: Sequelize.DECIMAL(15,2),
      //Redemption Limit Value daily
    }, 
   
    psprcrlb: {
      type: Sequelize.DECIMAL(15,2),
      //Redemption Limit Value monthly
    }, 
   
    psprcrlc: {
      type: Sequelize.DECIMAL(15,2),
      //Redemption Limit Value total
    },
    // psprcrlm: {
    //   type: Sequelize.INTEGER,
    //   default: 0,
    //   allowNull: false,
    //   //Redemption Limit (0 = Unlimited)
    // },
    // psprccvl: {
    //   type: Sequelize.DECIMAL(15, 2),
    //   default: 0,
    //   allowNull: false,
    //   //Capped Limit
    // },
    // psprcptp: {
    //   type: Sequelize.STRING(10),
    //   allowNull: false,
    //   //Promo Type (PRMTYPE: P - Percentage, F-Fixed Amount)
    // },
    // psprcpvl: {
    //   type: Sequelize.STRING(10),
    //   //Promo Value
    // },
    // psprcpid: {
    //   type: Sequelize.STRING(1),
    //   //Percentage Indicator (YESORNO)
    // },
    // psprcpct: {
    //   type: Sequelize.DECIMAL(5, 5),
    //   default: 0,
    //   //Percentage
    // },
    psprcbin: {
      type: Sequelize.STRING(10),
      //Balance Indicator(ADDPRL: PR -Premium, WS - Windscreen, GAP- GAP)
    },
    psprcrmk: {
      type: Sequelize.TEXT,
      //Promo Code Remarks
    },
    psprclrm: {
      type: Sequelize.TEXT,
      //Alternate Remarks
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
            'psprccde'
          ]
        }
      ]
    });

  return psrwprcp;
};
