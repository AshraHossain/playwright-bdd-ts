@smoke @regression
Feature: Microsoft search
  As a user
  I want to search from a browser
  So that I can validate end-to-end flow

  @smoke
  Scenario: Search for Playwright
    Given I open the Microsoft homepage
    When I search for "Playwright"
    Then I should see results related to "Playwright"
