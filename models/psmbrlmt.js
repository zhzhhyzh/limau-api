// Member Policy / Quotation Limit Increase Request

module.exports = (sequelize, Sequelize) => {
  const psmbrlmt = sequelize.define("psmbrlmt", {
    psmbruid: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Member ID
    },
    pslmtref: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Request Reference Number
    },
    pslmtdat: {
      type: Sequelize.DATE,
      defaultValue: new Date()
      // Request Date
    },
    pslmtsts: {
      type: Sequelize.STRING(10),
      defaultValue: "PEN"
      // Request Status (APRV)
    },
    pslmtstd: {
      type: Sequelize.DATE,
      defaultValue: new Date()
      // Request Status Date
    },
    pslmtrmk: {
      type: Sequelize.TEXT,
      // Approver Remarks
    },
    pslmtapv: {
      type: Sequelize.STRING(255),
      defaultValue: ""
      // Approver User Name
    },
    pslmtapd: {
      type: Sequelize.DATE,
      // Approver Date
    },
  }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['psmbruid', 'pslmtref']
        }
      ]
    });

  return psmbrlmt;
};