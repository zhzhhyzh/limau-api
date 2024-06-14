// Rewards Account Profiling

module.exports = (sequelize, Sequelize) => {
  const psrwdpfl = sequelize.define("psrwdpfl", {
    psrwpref: {
      type: Sequelize.STRING(100),
      allowNull: false,
      // Rewards Policy Reference
    },
    psrwmuid: {
      type: Sequelize.STRING(50),
      allowNull: false,
      // Rewards Member UID
    },
    psrwaccn: {
      type: Sequelize.STRING(100),
      defaultValue: ""
      // Account Number
    },
    pspflref: {
      type: Sequelize.STRING(100),
      allowNull: false,
      // Transaction Reference
    },
    pspflpdt: {
      type: Sequelize.DATE,
      allowNull: false,
      // Premium Date
    },
    pspflpmn: {
      type: Sequelize.INTEGER,
      allowNull: false
      // Premium Month
    },
    pspflsfd: {
      type: Sequelize.DATE,
      allowNull: false,
      // Premium Statement From Date
    },
    pspflstd: {
      type: Sequelize.DATE,
      allowNull: false,
      // Premium Statement To Date
    },
    pspflpmt: {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: false,
      // Premium Amount
    },
    pspflppd: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Premium Paid
    },
    pspflpdy: {
      type: Sequelize.INTEGER,
      defaultValue: 0
      // Days Paid
    },
    pspfludy: {
      type: Sequelize.INTEGER,
      defaultValue: 0
      // Days Used
    },
    pspfladc: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Admin Discount
    },
    pspflldy: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Low Usage Days
    },
    pspfllen: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Low Usage Earned
    },
    pspfldsc: {
      type: Sequelize.DECIMAL(7, 2),
      defaultValue: 0
      // Drive Safe Score
    },
    pspfldse: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Drive Safe Earned
    },
    pspfldsr: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Drive Safe Earned %
    },
    pspflste: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Steps Credit Earned
    },
    pspflrfe: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Referrer Earned
    },
    pspflree: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Referree Earned
    },
    pspflapa: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Average Premium Paid
    },
    pspfladp: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Average Days Paid
    },
    pspflala: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Average Usage (LUC)
    },
    pspflaln: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Average Usage Net (LUC Credit)
    },
    pspflasc: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Average Driving Score
    },
    pspflast: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Accumulated Steps
    },
    pspflacs: {
      type: Sequelize.DECIMAL(15, 2),
      defaultValue: 0
      // Average Accumulated Steps
    },
  }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['psrwpref', 'psrwmuid', 'psrwaccn', 'pspflpmn']
        }
      ]
    });

  return psrwdpfl;
};