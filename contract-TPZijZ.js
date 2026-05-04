//This is the 3rd .cct file I'm doing. The previous ones I calculated from head, so no code to show, sorry.

//The question: Subarray with Maximum Sum
//You are attempting to solve a Coding Contract. You have 10 tries remaining, after which the contract will self-destruct.


//Given the following integer array, find the contiguous subarray (containing at least one number) 
//which has the largest sum and return that sum. 'Sum' refers to the sum of all the numbers in the subarray. 
 // -2,5,0,-3,9,6,-5,9,9,-3,-7,-2,5,-10,10 

// My idea was: 
//  1) Define array1 and array2
//  2) read the array1 from left to right.
//  3) if the current element is negative, move to the next element
//  4) if the current element is zero or more, add the element to array2 at the end (last element number)
//  5) add up all the elements of the array2
//  6) show sum answer

// Well, apparently that's not how it works. A contiguous subarray means we can't skip over some elements.
//gemini says
//The Solution: The "Reset the Bucket" Method. The most famous way to solve this is an incredibly elegant algorithm 
//(known in computer science as Kadane's Algorithm).

//Imagine you are walking down the array from left to right, carrying a bucket.
//Put the current number in your bucket.
//If the number makes your bucket's total value drop below zero, empty the bucket completely. 
// A negative bucket will only drag down whatever positive numbers you find next, so it's better to just start a fresh chain.
//Every time you add a number, check: "Is this the highest number my bucket has ever reached?" If so, write that maximum number down.


function findMaxSubarray(numbers) {
    let currentBucket = 0;
    let maxSeenSoFar = numbers[0]; // Start by assuming the first number is the max

    for (let i = 0; i < numbers.length; i++) {
        // Add the current number to the bucket
        currentBucket = currentBucket + numbers[i];

        // Is this the highest the bucket has ever been?
        if (currentBucket > maxSeenSoFar) {
            maxSeenSoFar = currentBucket;
        }

        // Did the bucket drop below zero? Empty it!
        if (currentBucket < 0) {
            currentBucket = 0;
        }
    }

    return maxSeenSoFar;
}

//now to call the function: 
let contractNumbers = [-2,5,0,-3,9,6,-5,9,9,-3,-7,-2,5,-10,10];
findMaxSubarray(contractNumbers);
