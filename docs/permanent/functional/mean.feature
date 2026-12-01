Feature: Mean

  @rule:mean.average
  Rule: The mean is the sum of the numbers divided by how many there are

    @scn:mean.compute
    Scenario: compute the mean of a non-empty list
      Given the list [2, 4, 6]
      When the mean is computed
      Then the result is 4

    @scn:mean.round
    Scenario: round the mean to two decimals
      Given the list [1, 2]
      When the mean is computed with rounding
      Then the result is 1.50

  @rule:mean.needs-numbers
  Rule: The mean of an empty list is undefined

    @scn:mean.reject-empty
    Scenario: reject an empty list
      Given an empty list
      When the mean is computed
      Then an error is raised
