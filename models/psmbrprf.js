// Member Profile

module.exports = (sequelize, Sequelize) => {
  const psmbrprf = sequelize.define("psmbrprf", {
    psmbruid: {
      type: Sequelize.STRING(25),
      allowNull: false
      // Member ID
    },
    psmbrnme: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Name
    },
    psmbrpnm: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Preferred Name
    },
    psmbrctc: {
      type: Sequelize.STRING(10),
      defaultValue: "60"
      // Country Code
    },
    psmbrraw: {
      type: Sequelize.STRING(30),
      allowNull: false
      // Phone Number (raw)
    },
    psmbrphn: {
      type: Sequelize.STRING(30),
      allowNull: false
      // Phone Number (Formatted)
    },
    psmbreml: {
      type: Sequelize.STRING(255),
      allowNull: false,
      // Email Address
    },
    psmbrsts: {
      type: Sequelize.STRING(1),
      defaultValue: "A"
      // Account Status - General Code (USRSTS: A - Active, L - Locked , C - Closed)
    },
    psmbrstd: {
      type: Sequelize.DATE,
      defaultValue: new Date()
      // Account Status Date
    },
    psmbrdob: {
      type: Sequelize.STRING(15),
      allowNull: false,
      // Date of Birth
    },
    psmbrref: {
      type: Sequelize.STRING(25),
      defaultValue: ""
      // Member Referred By
    },
    psmbrrfd: {
      type: Sequelize.DATE,
      // Member Referred Date
    },
    psmbrpid: {
      type: Sequelize.STRING(255),
      defaultValue: ""
      // Policy System ID
    },
    psmbrdid: {
      type: Sequelize.STRING(50),
      defaultValue: ""
      // Damoov ID
    },
    psmbrpic: {
      type: Sequelize.STRING(255),
      defaultValue: ""
      // Member Profile Picture
    },
    psmbrpln: {
      type: Sequelize.STRING(2),
      defaultValue: "1"
      // Preferred Language
    },
    psmbrptk: {
      type: Sequelize.TEXT,
      defaultValue: ""
      // Member Access Token (i2go)
    },
    psmbrpke: {
      type: Sequelize.DATE,
      // Member Access Token Expired (i2go)
    },
    psmbrttk: {
      type: Sequelize.TEXT,
      defaultValue: ""
      // Member Access Token (telematic)
    },
    psmbrtke: {
      type: Sequelize.INTEGER,
      defaultValue: 0
      // Member Access Token Expired (telematic)
    },
    psmbrtrt: {
      type: Sequelize.TEXT,
      defaultValue: ""
      // Member Refresh Token (telematic)
    },
    psmbrtri: {
      type: Sequelize.DATE,
      // Member Token Issue Date (telematic)
    },
    psmbrrfc: {
      type: Sequelize.STRING(20),
      defaultValue: ""
      // Referral Code
    },
    psmbrlkl: {
      type: Sequelize.STRING(255),
      defaultValue: ""
      // Member Last Known State
    },
    psmbrltn: {
      type: Sequelize.STRING(255),
      defaultValue: ""
      // Member Last Known Town
    },
    psmbrsid: {
      type: Sequelize.STRING(255),
      defaultValue: ""
      // OneSignal Subscription ID
    },
    psmbrlnt: {
      type: Sequelize.DATE,
      // Last Notified Date Time
    },
    psmbrvhl: {
      type: Sequelize.INTEGER,
      defaultValue: 3,
      // Maximum Policy Limit
    },
    psmbrqol: {
      type: Sequelize.INTEGER,
      defaultValue: 5,
      // Maximum Quotation Limit
    },
    psmbrscr: {
      type: Sequelize.INTEGER,
      defaultValue: 0
      // Member Average Driving Score
    },
    psmbrfav: {
      type: Sequelize.STRING(255),
      defaultValue: ""
      // Favourite Vehicle (Driving)
    },
    psmbrlup: {
      type: Sequelize.DATE,
      defaultValue: new Date()
      // Last Known Location Update
    },
    crtuser: {
      type: Sequelize.STRING(255),
      defaultValue: "REG"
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
          fields: ['psmbruid', 'psmbrdid', 'psmbrpid', 'psmbrrfc', 'psmbrsid']
        }
      ]
    });

  return psmbrprf;
};