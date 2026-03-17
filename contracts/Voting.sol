// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

interface IUserRegistration {
    function isApprovedVoter(address _user) external view returns (bool);
}

contract Voting {
    address public admin;
    bool public votingStarted;

    IUserRegistration public userContract;

    struct Candidate {
        uint256 id;
        string name;
        string party;
        string qualification;
        uint256 age;
        uint256 voteCount;
        bool isApproved;
        bool isDeleted;
        address wallet;
    }

    uint256 public candidatesCount;
    mapping(uint256 => Candidate) public candidates;
    mapping(address => bool) public hasVoted;
    mapping(string => bool) private registeredNames; // Prevent duplicate names
    mapping(address => bool) private registeredWallets; // Prevent duplicate candidates
    address[] public voters; // To help reset votes if needed

    // EVENTS
    event CandidateRegistered(uint256 id, string name);
    event CandidateApproved(uint256 id, string name);
    event CandidateRemoved(uint256 id);
    event Voted(address voter, uint256 candidateId);
    event VotingStarted();
    event VotingStopped();
    event AdminChanged(address oldAdmin, address newAdmin);

    constructor(address _userContractAddress) {
        admin = msg.sender;
        userContract = IUserRegistration(_userContractAddress);
        votingStarted = false;
    }

    // MODIFIERS
    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can call this");
        _;
    }

    modifier onlyWhenVoting() {
        require(votingStarted, "Voting has not started");
        _;
    }

    // ADMIN FUNCTIONS
    function startVoting() public onlyAdmin {
        require(!votingStarted, "Voting already started");
        votingStarted = true;
        emit VotingStarted();
    }

    function stopVoting() public onlyAdmin {
        require(votingStarted, "Voting not started");
        votingStarted = false;
        emit VotingStopped();
    }

    function changeAdmin(address _newAdmin) public onlyAdmin {
        require(_newAdmin != address(0), "Invalid address");
        emit AdminChanged(admin, _newAdmin);
        admin = _newAdmin;
    }

    // CANDIDATE FUNCTIONS
    function registerCandidate(
        string memory _name,
        uint256 _age,
        string memory _party,
        string memory _qualification
    ) public {
        require(!registeredWallets[msg.sender], "Already registered");
        require(!registeredNames[_name], "Name already taken");
        require(bytes(_name).length > 0, "Name required");
        require(_age >= 18, "Minimum age is 18");
        require(bytes(_party).length > 0, "Party required");
        require(bytes(_qualification).length > 0, "Qualification required");

        candidatesCount++;
        candidates[candidatesCount] = Candidate({
            id: candidatesCount,
            name: _name,
            party: _party,
            qualification: _qualification,
            age: _age,
            voteCount: 0,
            isApproved: false,
            isDeleted: false,
            wallet: msg.sender
        });

        registeredWallets[msg.sender] = true;
        registeredNames[_name] = true;

        emit CandidateRegistered(candidatesCount, _name);
    }

    function approveCandidate(uint256 _candidateId) public onlyAdmin {
        require(_candidateId > 0 && _candidateId <= candidatesCount, "Invalid candidate ID");
        candidates[_candidateId].isApproved = true;
        emit CandidateApproved(_candidateId, candidates[_candidateId].name);
    }

    function removeCandidate(uint256 _candidateId) public onlyAdmin {
        require(_candidateId > 0 && _candidateId <= candidatesCount, "Invalid candidate ID");
        candidates[_candidateId].isDeleted = true;
        candidates[_candidateId].voteCount = 0;
        emit CandidateRemoved(_candidateId);
    }

    // VOTING FUNCTION
    function vote(uint256 _candidateId) public onlyWhenVoting {
        require(userContract.isApprovedVoter(msg.sender), "Not approved to vote");
        require(!hasVoted[msg.sender], "Already voted");
        require(_candidateId > 0 && _candidateId <= candidatesCount, "Invalid candidate");

        Candidate storage candidate = candidates[_candidateId];
        require(candidate.isApproved, "Not approved");
        require(!candidate.isDeleted, "Candidate removed");

        candidate.voteCount += 1;
        hasVoted[msg.sender] = true;
        voters.push(msg.sender);

        emit Voted(msg.sender, _candidateId);
    }

    // PUBLIC GETTERS
    function getAllCandidates() public view returns (Candidate[] memory) {
        uint256 count = 0;
        for (uint256 i = 1; i <= candidatesCount; i++) {
            if (!candidates[i].isDeleted) {
                count++;
            }
        }

        Candidate[] memory active = new Candidate[](count);
        uint256 index = 0;
        for (uint256 i = 1; i <= candidatesCount; i++) {
            if (!candidates[i].isDeleted) {
                active[index] = candidates[i];
                index++;
            }
        }
        return active;
    }

    function getCandidate(uint256 _id) public view returns (
        uint256, string memory, string memory, string memory, uint256, uint256, bool, bool, address
    ) {
        require(_id > 0 && _id <= candidatesCount, "Invalid candidate ID");
        Candidate memory c = candidates[_id];
        return (
            c.id, c.name, c.party, c.qualification,
            c.age, c.voteCount, c.isApproved, c.isDeleted, c.wallet
        );
    }

    function getVotes(uint256 _candidateId) public view returns (uint256) {
        require(_candidateId > 0 && _candidateId <= candidatesCount, "Invalid candidate");
        return candidates[_candidateId].voteCount;
    }

    function getTotalCandidates() public view returns (uint256) {
        return candidatesCount;
    }

    // (Optional) Admin reset function if needed
    function resetVotes() public onlyAdmin {
        for (uint256 i = 1; i <= candidatesCount; i++) {
            candidates[i].voteCount = 0;
        }

        for (uint256 i = 0; i < voters.length; i++) {
            hasVoted[voters[i]] = false;
        }

        delete voters;
    }
}
