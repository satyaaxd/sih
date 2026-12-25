// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/AccessControl.sol";

contract IdentityRegistry is AccessControl {
    bytes32 public constant IDENTITY_ADMIN_ROLE =
        keccak256("IDENTITY_ADMIN_ROLE");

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

    mapping(address => Identity) private identities;
    mapping(bytes32 => address) private didToWallet;

    event IdentityRegistered(
        address indexed wallet,
        string did,
        Role role
    );

    event IdentityUpdated(
        address indexed wallet,
        string did,
        Role role,
        bool active
    );

    event IdentityDeactivated(address indexed wallet);

    constructor(address initialAdmin) {
        require(initialAdmin != address(0), "Invalid admin");

        _grantRole(DEFAULT_ADMIN_ROLE, initialAdmin);
        _grantRole(IDENTITY_ADMIN_ROLE, initialAdmin);
    }

    function registerIdentity(
        address wallet,
        string calldata did,
        Role role
    ) external onlyRole(IDENTITY_ADMIN_ROLE) {
        require(wallet != address(0), "Invalid wallet");
        require(bytes(did).length > 0, "DID required");
        require(!identities[wallet].active, "Identity already active");

        bytes32 didHash = keccak256(bytes(did));

        require(
            didToWallet[didHash] == address(0),
            "DID already registered"
        );

        identities[wallet] = Identity({
            did: did,
            wallet: wallet,
            role: role,
            active: true,
            registeredAt: block.timestamp
        });

        didToWallet[didHash] = wallet;

        emit IdentityRegistered(wallet, did, role);
    }

    function updateIdentity(
        address wallet,
        Role newRole
    ) external onlyRole(IDENTITY_ADMIN_ROLE) {
        require(identities[wallet].active, "Identity not active");

        identities[wallet].role = newRole;

        emit IdentityUpdated(
            wallet,
            identities[wallet].did,
            newRole,
            true
        );
    }

    function deactivateIdentity(
        address wallet
    ) external onlyRole(IDENTITY_ADMIN_ROLE) {
        require(identities[wallet].active, "Identity not active");

        identities[wallet].active = false;

        emit IdentityDeactivated(wallet);
    }

    function getIdentity(
        address wallet
    ) external view returns (Identity memory) {
        return identities[wallet];
    }

    function getWalletByDID(
        string calldata did
    ) external view returns (address) {
        return didToWallet[keccak256(bytes(did))];
    }

    function isActive(
        address wallet
    ) external view returns (bool) {
        return identities[wallet].active;
    }

    function hasRole(
        address wallet,
        Role requiredRole
    ) external view returns (bool) {
        return
            identities[wallet].active &&
            identities[wallet].role == requiredRole;
    }
}