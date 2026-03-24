// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

contract UserRegistration {
    struct Voter {
        string name;
        string email;
        string password;
        address wallet;
        bool isApproved;
    }

    mapping(address => Voter) public voters;
    address[] public voterAddresses;
    address public admin;

    event VoterRegistered(address indexed voter, string name);
    event VoterApproved(address indexed voter);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    constructor() {
        admin = msg.sender; // The deployer becomes the admin
    }

    function registerVoter(string memory _name, string memory _email, string memory _password) public {
        require(bytes(_name).length > 0, "Name cannot be empty");
        require(bytes(_email).length > 0, "Email cannot be empty");
        require(bytes(_password).length > 0, "Password cannot be empty");
        require(voters[msg.sender].wallet == address(0), "Already registered");

        voters[msg.sender] = Voter(_name, _email, _password, msg.sender, false);
        voterAddresses.push(msg.sender);
        emit VoterRegistered(msg.sender, _name);
    }

    function approveVoter(address _voter) public onlyAdmin {
        require(voters[_voter].wallet != address(0), "Voter not found");
        require(!voters[_voter].isApproved, "Voter already approved");

        voters[_voter].isApproved = true;
        emit VoterApproved(_voter);
    }

    // ✅ This is the only change: renamed & set to `external`
    function isApprovedVoter(address _voter) external view returns (bool) {
        return voters[_voter].isApproved;
    }

    function getVoter(address _voter) public view returns (string memory, string memory, string memory, address, bool) {
        require(voters[_voter].wallet != address(0), "Voter not found");
        Voter memory voter = voters[_voter];
        return (voter.name, voter.email, voter.password, voter.wallet, voter.isApproved);
    }

    function getAllVoterAddresses() external view returns (address[] memory) {
        return voterAddresses;
    }
}
