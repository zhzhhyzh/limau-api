// Website Content's Document

module.exports = (sequelize, Sequelize) => {
  const pscondpf = sequelize.define("pscondpf", {
    psconref: {
      type: Sequelize.STRING(50),
      allowNull: false
      // Content Reference
    },
    psconsqn: {
      type: Sequelize.INTEGER,
      allowNull: false,
      // Content Sequence Number
    },
    psdoctyp: {
      type: Sequelize.STRING(10),
      allowNull: false
      // Document Type (DOCTYPE: PDF,PNG,JPG,JPEG)
    },
    psdocfnm: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Document Name
    },
    psdocstd: {
      type: Sequelize.DATE,
      allowNull: false
      // Document Start Date
    },
    psdocetd: {
      type: Sequelize.DATE,
      // Document End Date
    },
    psdocsts: {
      type: Sequelize.STRING(1),
      defaultValue: "Y"
      // Document Status (YESORNO)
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
          fields: ['psconref', 'psconsqn']
        }
      ]
    });

  return pscondpf;
};