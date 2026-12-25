// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IIdentityRegistryAccess {
    enum Role {
        Employee,
        Manager,
        Admin,
        Auditor
    }

    struct Identity {
        string did;
        address wallet;
        Role role;
        bool active;
        uint256 registeredAt;
    }

    function getIdentity(
        address wallet
    ) external view returns (Identity memory);
}

contract RoleAccessControl {
    IIdentityRegistryAccess public immutable identityRegistry;

    uint8 private constant EMPLOYEE = 0;
    uint8 private constant MANAGER = 1;
    uint8 private constant ADMIN = 2;
    uint8 private constant AUDITOR = 3;

    enum Permission {
        VIEW_IDENTITY,
        MANAGE_IDENTITY,
        ISSUE_CLEARANCE,
        MANAGE_CLEARANCE,
        VIEW_ASSETS,
        MANAGE_ASSETS,
        APPROVE_ASSETS,
        AUDIT_SYSTEM,
        EMERGENCY_ACCESS
    }

    constructor(address identityRegistryAddress) {
        require(
            identityRegistryAddress != address(0),
            "Invalid identity registry"
        );

        identityRegistry = IIdentityRegistryAccess(
            identityRegistryAddress
        );
    }

    function hasPermission(
        address wallet,
        Permission permission
    ) public view returns (bool) {
        IIdentityRegistryAccess.Identity memory identity =
            identityRegistry.getIdentity(wallet);

        if (!identity.active) {
            return false;
        }

        return _permissionForRole(
            uint8(identity.role),
            permission
        );
    }

    function _permissionForRole(
        uint8 role,
        Permission permission
    ) internal pure returns (bool) {

        // ADMIN
        if (role == ADMIN) {
            return true;
        }

        // MANAGER
        if (role == MANAGER) {
            return (
                permission == Permission.VIEW_IDENTITY ||
                permission == Permission.ISSUE_CLEARANCE ||
                permission == Permission.MANAGE_CLEARANCE ||
                permission == Permission.VIEW_ASSETS ||
                permission == Permission.MANAGE_ASSETS ||
                permission == Permission.APPROVE_ASSETS
            );
        }

        // EMPLOYEE
        if (role == EMPLOYEE) {
            return (
                permission == Permission.VIEW_IDENTITY ||
                permission == Permission.VIEW_ASSETS
            );
        }

        // AUDITOR
        if (role == AUDITOR) {
            return (
                permission == Permission.VIEW_IDENTITY ||
                permission == Permission.VIEW_ASSETS ||
                permission == Permission.AUDIT_SYSTEM
            );
        }

        return false;
    }

    function canViewIdentity(
        address wallet
    ) external view returns (bool) {
        return hasPermission(
            wallet,
            Permission.VIEW_IDENTITY
        );
    }

    function canManageIdentity(
        address wallet
    ) external view returns (bool) {
        return hasPermission(
            wallet,
            Permission.MANAGE_IDENTITY
        );
    }

    function canIssueClearance(
        address wallet
    ) external view returns (bool) {
        return hasPermission(
            wallet,
            Permission.ISSUE_CLEARANCE
        );
    }

    function canManageClearance(
        address wallet
    ) external view returns (bool) {
        return hasPermission(
            wallet,
            Permission.MANAGE_CLEARANCE
        );
    }

    function canViewAssets(
        address wallet
    ) external view returns (bool) {
        return hasPermission(
            wallet,
            Permission.VIEW_ASSETS
        );
    }

    function canManageAssets(
        address wallet
    ) external view returns (bool) {
        return hasPermission(
            wallet,
            Permission.MANAGE_ASSETS
        );
    }

    function canApproveAssets(
        address wallet
    ) external view returns (bool) {
        return hasPermission(
            wallet,
            Permission.APPROVE_ASSETS
        );
    }

    function canAudit(
        address wallet
    ) external view returns (bool) {
        return hasPermission(
            wallet,
            Permission.AUDIT_SYSTEM
        );
    }
}