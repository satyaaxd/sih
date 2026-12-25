// SPDX-License-Identifier: MIT
pragma solidity ^0.8.34;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

interface IIdentityRegistry {
    function isActive(address wallet) external view returns (bool);
}

contract SecurityClearance is ERC721, Ownable {
    enum ClearanceLevel {
        NONE,
        CONFIDENTIAL,
        SECRET,
        TOP_SECRET
    }

    struct Clearance {
        ClearanceLevel level;
        uint256 issuedAt;
        bool active;
    }

    IIdentityRegistry public immutable identityRegistry;

    uint256 private _nextTokenId = 1;

    mapping(uint256 => Clearance) private _clearances;
    mapping(address => uint256) private _walletToToken;

    event ClearanceIssued(
        address indexed employee,
        uint256 indexed tokenId,
        ClearanceLevel level
    );

    event ClearanceRevoked(
        address indexed employee,
        uint256 indexed tokenId
    );

    event ClearanceLevelUpdated(
        address indexed employee,
        uint256 indexed tokenId,
        ClearanceLevel newLevel
    );

    constructor(
        address initialOwner,
        address identityRegistryAddress
    )
        ERC721("SecureChain Security Clearance", "SCLR")
        Ownable(initialOwner)
    {
        require(
            identityRegistryAddress != address(0),
            "Invalid identity registry"
        );

        identityRegistry = IIdentityRegistry(identityRegistryAddress);
    }

    function issueClearance(
        address employee,
        ClearanceLevel level
    ) external onlyOwner returns (uint256) {
        require(employee != address(0), "Invalid employee");

        require(
            identityRegistry.isActive(employee),
            "Identity is not active"
        );

        require(
            level != ClearanceLevel.NONE,
            "Invalid clearance"
        );

        require(
            _walletToToken[employee] == 0,
            "Clearance already exists"
        );

        uint256 tokenId = _nextTokenId++;

        _safeMint(employee, tokenId);

        _clearances[tokenId] = Clearance({
            level: level,
            issuedAt: block.timestamp,
            active: true
        });

        _walletToToken[employee] = tokenId;

        emit ClearanceIssued(
            employee,
            tokenId,
            level
        );

        return tokenId;
    }

    function revokeClearance(
        address employee
    ) external onlyOwner {
        uint256 tokenId = _walletToToken[employee];

        require(
            tokenId != 0,
            "No clearance found"
        );

        require(
            _clearances[tokenId].active,
            "Clearance already revoked"
        );

        _clearances[tokenId].active = false;

        emit ClearanceRevoked(
            employee,
            tokenId
        );
    }

    function updateClearanceLevel(
        address employee,
        ClearanceLevel newLevel
    ) external onlyOwner {
        require(
            newLevel != ClearanceLevel.NONE,
            "Invalid clearance"
        );

        uint256 tokenId = _walletToToken[employee];

        require(
            tokenId != 0,
            "No clearance found"
        );

        require(
            _clearances[tokenId].active,
            "Clearance is revoked"
        );

        _clearances[tokenId].level = newLevel;

        emit ClearanceLevelUpdated(
            employee,
            tokenId,
            newLevel
        );
    }

    function getClearance(
        address employee
    )
        external
        view
        returns (
            uint256 tokenId,
            ClearanceLevel level,
            uint256 issuedAt,
            bool active
        )
    {
        tokenId = _walletToToken[employee];

        require(
            tokenId != 0,
            "No clearance found"
        );

        Clearance memory clearance = _clearances[tokenId];

        return (
            tokenId,
            clearance.level,
            clearance.issuedAt,
            clearance.active
        );
    }

    function hasActiveClearance(
        address employee
    ) external view returns (bool) {
        uint256 tokenId = _walletToToken[employee];

        if (tokenId == 0) {
            return false;
        }

        return _clearances[tokenId].active;
    }

    function clearanceLevel(
        address employee
    ) external view returns (ClearanceLevel) {
        uint256 tokenId = _walletToToken[employee];

        if (tokenId == 0) {
            return ClearanceLevel.NONE;
        }

        return _clearances[tokenId].level;
    }

    /*
     * SOULBOUND SECURITY
     *
     * Mint:
     * from == address(0)
     *
     * Burn:
     * to == address(0)
     *
     * Transfer:
     * from != address(0) && to != address(0)
     *
     * Normal transfers are rejected.
     */
    function _update(
        address to,
        uint256 tokenId,
        address auth
    )
        internal
        override
        returns (address)
    {
        address from = _ownerOf(tokenId);

        if (
            from != address(0) &&
            to != address(0)
        ) {
            revert("Security clearance is soulbound");
        }

        return super._update(to, tokenId, auth);
    }
}