const { expect } = require("chai");

describe("mylib arithmetic functions", function () {
    let mylib;

    before(function () {
        mylib = require("../mylib");
    });

    after(function () {
        delete require.cache[require.resolve("../mylib")];
    });

    it("adds two numbers", function () {
        expect(mylib.add(2, 3)).to.equal(5);
    });

    it("subtracts the second number from the first", function () {
        expect(mylib.subtract(5, 2)).to.equal(3);
    });

    it("multiplies two numbers", function () {
        expect(mylib.multiply(4, 3)).to.equal(12);
    });

    it("divides the first number by the second", function () {
        expect(mylib.divide(8, 2)).to.equal(4);
    });

    it("throws an error when dividing by zero", function () {
        expect(() => mylib.divide(8, 0))
            .to.throw(Error, "Cannot divide by zero");
    });
});
