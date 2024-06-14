// Rewards Product Parameter

module.exports = (sequelize, Sequelize) => {
  const psrwprdp = sequelize.define("psrwprdp", {
    psprdcde: {
      type: Sequelize.STRING(10),
      allowNull: false,
      unique: 'unique_key'
      // Product Code
    },
    psprddsc: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Product Description
    },
    psprdlds: {
      type: Sequelize.STRING(255)
      // Product Local  Description
    },
    psprdefd: {
      type: Sequelize.DATE,
      allowNull: false,
      //Effective Date
    },
    psprdexp: {
      type: Sequelize.DATE
      //Expiry data
    },
    psprdccr: {
      type: Sequelize.STRING(10),
      allowNull: false,
      //Currency Code(PRDCCR: MYR-MALAYSIAN RINGGIT)
    },
    psprdpmt: {
      type: Sequelize.STRING(10),
      allowNull: false,
      //Posting Method (PRDPMTD: MEAVRL - Month End Average Rolling, )
    },
    psprddrc: {
      type: Sequelize.STRING(10),
      // allowNull: false,
      //Duration Code (FREQ: M-Month, Y-Year, D-Day)
    },
    psprddrv: {
      type: Sequelize.INTEGER,
      // allowNull: false,
      //Duration Value
    },
    psprdaws: {
      type: Sequelize.INTEGER,
      //Average Walking Steps
    },
    psprdfut: {
      type: Sequelize.INTEGER,
      //Fullday Usage Tolerance(Mins)
    },
    psprdcid: {
      type: Sequelize.STRING(1),

      default: 'Y',
      //Cashable Indicator (YESORNO - Y-Yes, N-No)
    },
    psprdexc: {
      type: Sequelize.STRING(10),
      //Expiry Duration Code (FREQ: M- Month, Y-Year, D-Day)
    },
    psprdexv: {
      type: Sequelize.INTEGER,
      //Expiry Duration
    },
    psprdscp: {
      type: Sequelize.DECIMAL(10, 5),

      //Step Credit %
    },
    psprdraa: {
      type: Sequelize.DECIMAL(15, 2),

      //Referee Amount
    },
    psprdrfa: {
      type: Sequelize.DECIMAL(15, 2),

      //Referer Amount
    },
    psprddsp: {
      type: Sequelize.DECIMAL(10, 5),

      //Discounted %
    },
    psprdet1: {
      type: Sequelize.STRING(10),
      allowNull: false
      //Earning TC1
    },
    psprdet2: {
      type: Sequelize.STRING(10),
      default: ''
      //Earning TC2
    },
    psprdet3: {
      type: Sequelize.STRING(10),
     default:''
      //Earning TC3
    },
    psprdet4: {
      type: Sequelize.STRING(10),
      default: ''
      //Earning TC4
    },
    psprdrt1: {
      type: Sequelize.STRING(10),
      allowNull: false
      //Redemption TC (DDL from transaction code)
    },
    psprdrt2: {
      type: Sequelize.STRING(10),
      default: ''
      //Redemption TC (DDL from transaction code)
    },
    psprduai:{
      type: Sequelize.STRING(1),
      defaultValue: "N"
      // Product User Account Indicator (YESORNO)
    },
    // psprdoai: {
    //   type: Sequelize.STRING(1),
    //   default: 'Y',
    //   //Sub Account Creation (YESORNO)
    // },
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
            'psprdcde'
          ]
        }
      ]
    });

  return psrwprdp;
};
