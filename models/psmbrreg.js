// Member Profile

module.exports = (sequelize, Sequelize) => {
  const psmbrreg = sequelize.define("psmbrreg", {
    psmbrrgf: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Registration Reference Number (UUIDV4)
    },
    psmbrnme: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Full Name Name
    },
    psmbrctc: {
      type: Sequelize.STRING(10),
      defaultValue: "60"
      // Country Code
    },
    psmbrraw: {
      type: Sequelize.STRING(30),
      allowNull: false
      // Phone Number (Raw)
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
    psmbrvrf: {
      type: Sequelize.STRING(1),
      defaultValue: "N"
      // Verified? (YESORNO)
    },
    psmbrvrd: {
      type: Sequelize.DATE
      // Verify Date Time
    }
  }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['psmbruid', 'psmbridn', 'psmbrpid']
        }
      ]
    });

  return psmbrreg;
};