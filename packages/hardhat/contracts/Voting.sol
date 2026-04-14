// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

contract Voting {
    address public owner;
    string public proposalDescription;
    uint256 public yesCount;
    uint256 public noCount;
    mapping(address => bool) public hasVoted;

    event Voted(address indexed voter, bool choice, uint256 timestamp);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }

    constructor(string memory _description) {
        owner = msg.sender;
        proposalDescription = _description;
    }

    function vote(bool _choice) external {
        require(!hasVoted[msg.sender], "You have already voted");
        hasVoted[msg.sender] = true;

        if (_choice) {
            yesCount++;
        } else {
            noCount++;
        }

        emit Voted(msg.sender, _choice, block.timestamp);
    }

    function getResults() external view returns (uint256, uint256) {
        return (yesCount, noCount);
    }

    function getDescription() external view returns (string memory) {
        return proposalDescription;
    }

    // Дополнительная write-функция для владельца (создание нового опроса)
    function newProposal(string memory _newDescription) external onlyOwner {
        proposalDescription = _newDescription;
        yesCount = 0;
        noCount = 0;
        // Сброс маппинга потребовал бы много газа, поэтому оставляем историю.
        // В учебных целях допустимо, но для реального применения нужно создать новый контракт.
    }
}