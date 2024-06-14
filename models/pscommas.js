// Company Master File

module.exports = (sequelize, Sequelize) => {
  const pscommas = sequelize.define("pscommas", {
    pscomuid: {
      type: Sequelize.STRING(25),
      allowNull: false
      // Company UID (Auto generate from sequence and prefix is C)
    },
    pscomnme: {
      type: Sequelize.STRING(255),
      allowNull: false,
      // Company Name
    },
    // pscomlnm: {
    //   type: Sequelize.STRING(255),
    //   defaultValue: ""
    //   // Company Local name
    // },
    pscomrmk: {
      type: Sequelize.STRING(255),
      defaultValue: ""
      // Company Remarks
    },
    // pscomlrm: {
    //   type: Sequelize.STRING(255),
    //   defaultValue: ""
    //   // Company Local Remarks
    // },
    pscomidt: {
      type: Sequelize.STRING(10),
      allowNull: false
      // ID Type (IDTYPE: NSSM - New SSM, NRIC - New IC Number, BR - Business Registration)
    },
    pscomidn: {
      type: Sequelize.STRING(50),
      allowNull: false
      // ID Number
    },
    pscompic: {
      type: Sequelize.STRING(255),
      defaultValue: ""
      // Company Person In Charge
    },
    pscomphn: {
      type: Sequelize.STRING(35),
      allowNull: false
      // Company PIC Contact 
    },
    pscomeml: {
      type: Sequelize.STRING(100),
      allowNull: false
      // Company Email Address
    },
    pscompln: {
      type: Sequelize.STRING(10),
      defaultValue: "FREE"
      // Business Plan
    },
    pscomnpl: {
      type: Sequelize.STRING(10),
      defaultValue: "FREE"
      // Business Plan (Next)
    },
    pscomptp: {
      type: Sequelize.STRING(10),
      defaultValue: ""
      // Business Plan Type - (PLANTYPE: Y - Yearly, M - Monthly)
    },
    pscompsd: {
      type: Sequelize.DATE,
      defaultValue: new Date()
      // Business Plan - Joined Date
    },
    pscomped: {
      type: Sequelize.DATE,
      // Business Plan - End Date
    },
    pscomsts: {
      type: Sequelize.STRING(1),
      defaultValue: "Y"
      // Company Status (YESORNO)
    },
    pscomstd: {
      type: Sequelize.DATE,
      defaultValue: new Date()
      // Company Status Date
    },
    pscomad1 :{
      type: Sequelize.STRING(255),
      allowNull: false
      // Address Line 1
    },
    pscomad2:{
      type: Sequelize.STRING(255),
      // Address Line 2
    },
    pscomcty :{
      type: Sequelize.STRING(255),
      allowNull: false
      // City
    },
    pscomsta :{
      type: Sequelize.STRING(10),
      allowNull: false
      // State
    },
    pscomzip :{
      type: Sequelize.STRING(10),
      allowNull: false
      // Postal Code
    },
    crtuser: {
      type: Sequelize.STRING(255)
      // Creation User
    },
    mntuser: {
      type: Sequelize.STRING(255)
      // Last Maint User
    }
  }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['pscomuid', 'pscomidn']
        }
      ]
    });

  return pscommas;
};