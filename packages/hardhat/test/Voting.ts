import { expect } from "chai";
import { ethers } from "hardhat";

describe("Voting", function () {
  let voting: any;
  let owner: any;
  let addr1: any;
  let addr2: any;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const Voting = await ethers.getContractFactory("Voting");
    voting = await Voting.deploy("Test proposal");
  });

  it("Should allow a user to vote and update counts", async function () {
    await voting.connect(addr1).vote(true);
    const [yes, no] = await voting.getResults();
    expect(yes).to.equal(1);
    expect(no).to.equal(0);
  });

  it("Should emit Voted event on successful vote", async function () {
    const tx = await voting.connect(addr2).vote(false);
    const receipt = await tx.wait();
    
    const event = receipt.logs.find((log: any) => log.fragment?.name === "Voted");
    expect(event).to.not.be.undefined;
    expect(event.args[0]).to.equal(addr2.address);
    expect(event.args[1]).to.equal(false);
    expect(event.args[2]).to.be.a("bigint");
  });

  it("Should revert if the same address votes twice", async function () {
    await voting.connect(addr1).vote(true);
    await expect(voting.connect(addr1).vote(false)).to.be.revertedWith("You have already voted");
  });
});