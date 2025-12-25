const User = require('./User');
const Report = require('./Report');
const AccessGrant = require('./AccessGrant');

// 1. User has many Reports (Owner) - EXISTING
User.hasMany(Report, { foreignKey: 'userId', onDelete: 'CASCADE' });
Report.belongsTo(User, { foreignKey: 'userId', as: 'Owner' }); // Added alias 'Owner'

// 2. Sharing Logic (New)
// A Report can be shared with many Users
Report.belongsToMany(User, { through: AccessGrant, as: 'SharedWith', foreignKey: 'reportId' });
// A User can have many Shared Reports
User.belongsToMany(Report, { through: AccessGrant, as: 'SharedReports', foreignKey: 'userId' });

module.exports = { User, Report, AccessGrant };