db.getUser("analista", { showPrivileges: true }).inheritedPrivileges
db.revokeRolesFromUser("analista", ["lectorVentas"])
db.getUser("analista", { showPrivileges: true }).inheritedPrivileges
