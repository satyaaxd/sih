// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";

interface IIdentityRegistryAsset {
    struct Identity {
        string did;
        address wallet;
        uint8 role;
        bool active;
        uint256 registeredAt;
    }

    function getIdentity(
        address wallet
    ) external view returns (Identity memory);
}

interface IRoleAccessControlAsset {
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

    function hasPermission(
        address wallet,
        Permission permission
    ) external view returns (bool);
}

contract AssetNFT is ERC721 {
    IIdentityRegistryAsset public immutable identityRegistry;
    IRoleAccessControlAsset public immutable roleAccessControl;

    uint256 private _nextTokenId = 1;

    enum AssetStatus {
        Active,
        Suspended,
        Retired
    }

    struct Asset {
        string assetId;
        string assetType;
        string metadataURI;
        AssetStatus status;
        uint256 createdAt;
    }

    mapping(uint256 => Asset) private _assets;

    mapping(string => uint256) private _assetIdToToken;

    event AssetCreated(
        uint256 indexed tokenId,
        string assetId,
        string assetType
    );

    event AssetAssigned(
        uint256 indexed tokenId,
        address indexed employee
    );

    event AssetStatusUpdated(
        uint256 indexed tokenId,
        AssetStatus status
    );

    constructor(
        address identityRegistryAddress,
        address roleAccessControlAddress
    )
        ERC721(
            "SecureChain Digital Asset",
            "SCA"
        )
    {
        require(
            identityRegistryAddress != address(0),
            "Invalid identity registry"
        );

        require(
            roleAccessControlAddress != address(0),
            "Invalid access control"
        );

        identityRegistry =
            IIdentityRegistryAsset(identityRegistryAddress);

        roleAccessControl =
            IRoleAccessControlAsset(roleAccessControlAddress);
    }

    // Admin or Manager creates an organizational asset.
    function createAsset(
        string calldata assetId,
        string calldata assetType,
        string calldata metadataURI
    )
        external
        returns (uint256)
    {
        require(
            roleAccessControl.hasPermission(
                msg.sender,
                IRoleAccessControlAsset.Permission.MANAGE_ASSETS
            ),
            "Not authorized to create asset"
        );

        require(
            bytes(assetId).length > 0,
            "Asset ID required"
        );

        require(
            _assetIdToToken[assetId] == 0,
            "Asset already exists"
        );

        uint256 tokenId = _nextTokenId++;

        _safeMint(msg.sender, tokenId);

        _assets[tokenId] = Asset({
            assetId: assetId,
            assetType: assetType,
            metadataURI: metadataURI,
            status: AssetStatus.Active,
            createdAt: block.timestamp
        });

        _assetIdToToken[assetId] = tokenId;

        emit AssetCreated(
            tokenId,
            assetId,
            assetType
        );

        return tokenId;
    }

    // Admin or Manager assigns an asset to an active employee.
    function assignAsset(
        uint256 tokenId,
        address employee
    )
        external
    {
        require(
            roleAccessControl.hasPermission(
                msg.sender,
                IRoleAccessControlAsset.Permission.MANAGE_ASSETS
            ),
            "Not authorized to assign asset"
        );

        require(
            _ownerOf(tokenId) != address(0),
            "Asset does not exist"
        );

        IIdentityRegistryAsset.Identity memory identity =
            identityRegistry.getIdentity(employee);

        require(
            identity.active,
            "Employee identity not active"
        );

        address currentOwner = ownerOf(tokenId);

        _transfer(
            currentOwner,
            employee,
            tokenId
        );

        emit AssetAssigned(
            tokenId,
            employee
        );
    }

    // Admin or Manager changes asset status.
    function updateAssetStatus(
        uint256 tokenId,
        AssetStatus newStatus
    )
        external
    {
        require(
            roleAccessControl.hasPermission(
                msg.sender,
                IRoleAccessControlAsset.Permission.MANAGE_ASSETS
            ),
            "Not authorized"
        );

        require(
            _ownerOf(tokenId) != address(0),
            "Asset does not exist"
        );

        _assets[tokenId].status = newStatus;

        emit AssetStatusUpdated(
            tokenId,
            newStatus
        );
    }

    // Read complete asset information.
    function getAsset(
        uint256 tokenId
    )
        external
        view
        returns (Asset memory)
    {
        require(
            _ownerOf(tokenId) != address(0),
            "Asset does not exist"
        );

        return _assets[tokenId];
    }

    // Find NFT token ID using the organizational asset ID.
    function getTokenByAssetId(
        string calldata assetId
    )
        external
        view
        returns (uint256)
    {
        return _assetIdToToken[assetId];
    }

    // Return all assets owned by a wallet.
    function getOwnedAssets(
        address wallet
    )
        external
        view
        returns (uint256[] memory)
    {
        uint256 total = _nextTokenId - 1;

        uint256 count = 0;

        for (
            uint256 i = 1;
            i <= total;
            i++
        ) {
            if (_ownerOf(i) == wallet) {
                count++;
            }
        }

        uint256[] memory tokenIds =
            new uint256[](count);

        uint256 index = 0;

        for (
            uint256 i = 1;
            i <= total;
            i++
        ) {
            if (_ownerOf(i) == wallet) {
                tokenIds[index] = i;
                index++;
            }
        }

        return tokenIds;
    }

    // Only active identities can receive assets.
    function _update(
        address to,
        uint256 tokenId,
        address auth
    )
        internal
        override
        returns (address)
    {
        if (to != address(0)) {
            IIdentityRegistryAsset.Identity memory identity =
                identityRegistry.getIdentity(to);

            require(
                identity.active,
                "Recipient identity not active"
            );
        }

        return super._update(
            to,
            tokenId,
            auth
        );
    }
}