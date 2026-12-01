# Paper explorer: COVID-19 antibodies in Yaoundé

*Key findings from a 2020 door-to-door survey · Nwosu et al., Nature Communications, 2021*

## Paper summary

**SARS-CoV-2 antibody seroprevalence and associated risk factors in an urban district in Cameroon**

Kene Nwosu, Joseph Fokam, Franck Wanda, Lucien Mama, Erol Orel, Nicolas Ray, Jeanine Meke, Armel Tassegning, Desire Takou, Eric Mimbe, Beat Stoll, Josselin Guillebert, Eric Comte, Olivia Keiser, Laura Ciaffi. *Nature Communications* 12, 5851 (2021). https://doi.org/10.1038/s41467-021-25946-0

| Number | Label |
|---|---|
| 29% | had antibodies to the COVID-19 virus |
| 322× | times more infections than official case counts implied |
| 64% | of people with antibodies had no symptoms |
| 971 | people tested in 180 households |

In October and November 2020, a team visited 180 randomly chosen households in the Cité Verte health district of Yaoundé, Cameroon, and tested 971 people for antibodies to the COVID-19 virus.

About 29% had antibodies, meaning they had been infected at some point. That is roughly 322 times the rate implied by the country's official case counts at the time, most likely because few people were tested.

Most people with antibodies (64%) said they had no symptoms. Men, people with obesity and people living in large households were more likely to have antibodies.

## Visual abstract

- Title: COVID-19 antibodies in Yaoundé, Cameroon. A door-to-door antibody survey in the Cité Verte health district, October–November 2020
- Where: Cité Verte health district, Yaoundé. About 433,000 residents in 9 neighbourhoods
- Who: 971 people in 180 households chosen at random. Aged 5 to 80, median age 26, 57% women
- How: Finger-prick antibody test, done at home. Accuracy checked on 246 pre-pandemic samples
- Main result: 29% had antibodies, a sign of past infection (95% CI 23.8–34.9%, adjusted for age, sex and test accuracy). About 126,000 of the district's 433,000 people
- Compared with official counts: official case counts implied 0.09%; this survey found 29%; about 322× more infections than official counts showed, as few people were tested
- Higher odds of antibodies: men vs women 1.6×; obesity (BMI > 30) 1.8×; household of 6+ 1.6×
- Among people with antibodies: 64% had no symptoms; 9% sought health care
- Footer: Antibodies show past infection, not protection. Most residents had still not been infected.

## Interactive charts

Options: Age / Sex / Neighbourhood; As tested / Adjusted.

Adjusted = reweighted to the city's age and sex mix and corrected for test accuracy. Lines show 95% confidence intervals. Source: Table 2 of the paper.

| Group | As tested (95% CI) | Adjusted (95% CI) |
|---|---|---|
| Overall | 31.1 (27.8–34.6) | 29.2 (23.8–34.9) |
| 5–14 | 28.6 (22.2–36) | 26.1 (17.6–35.6) |
| 15–29 | 30.2 (25.3–35.5) | 28.5 (21.7–35.9) |
| 30–44 | 32.5 (26.4–39.4) | 30.8 (22.3–40.4) |
| 45–64 | 33.3 (26.4–41.1) | 32.5 (23.4–42.6) |
| 65+ | 37.5 (23.1–54.6) | 38.7 (20.6–59.9) |
| Female | 28.1 (23.7–32.8) | 25.3 (19–32.2) |
| Male | 35.1 (30.3–40.1) | 33.1 (26.4–40.5) |
| Cité Verte | 22.2 (13.2–34.9) | 18.4 (6.9–33.8) |
| Briqueterie | 34.9 (25.9–45.2) | 32 (21.4–44.2) |
| Carriere | 30.5 (23.6–38.4) | 29 (19.7–39.5) |
| Ekoudou | 34.2 (26.7–42.6) | 33.3 (24–44) |
| Messa | 35.4 (18–57.9) | 34.4 (12.9–62.4) |
| Mokolo | 28.1 (18.1–40.9) | 26.3 (12.6–44.1) |
| Nkomkana | 24 (13.7–38.6) | 19.3 (6.6–37.5) |
| Tsinga | 34.6 (26.8–43.3) | 33.9 (23.5–45.7) |
| Tsinga Oliga | 32.8 (17.3–53.2) | 30.6 (11.6–56.1) |

## Live R code

This code runs in your browser with webR, a version of R built for web pages. You don't need R installed, but you need internet access when the page opens: it downloads R and the tidyverse, which takes about a minute. After that, everything runs on your own computer. The survey data are loaded as df. Edit the code and press Run.

**Count**

```r
library(tidyverse)

# How many people had antibodies (IgG)?
df |>
  count(igg_result) |>
  mutate(percent = round(100 * n / sum(n), 1))
```

**By sex**

```r
library(tidyverse)

# Share with antibodies, by sex
df |>
  group_by(sex) |>
  summarise(people = n(),
            percent_positive = round(100 * mean(igg_result == "Positive"), 1))
```

**Plot**

```r
library(tidyverse)

# Share with antibodies, by age group
df |>
  mutate(age_group = cut(age_years, c(0, 14, 29, 44, 64, Inf),
                         labels = c("5-14", "15-29", "30-44", "45-64", "65+"))) |>
  group_by(age_group) |>
  summarise(percent = 100 * mean(igg_result == "Positive")) |>
  ggplot(aes(age_group, percent)) +
  geom_col(fill = "#0b6e99") +
  labs(x = "Age group", y = "% with antibodies") +
  theme_minimal(base_size = 14)
```

In the survey, 31% of people tested positive (the Count example above). But the test makes mistakes, so this is not quite the share who were really infected. The next section uses R to correct for that.

## Interactive simulation

The test misses some infections (its sensitivity) and wrongly flags some people who were never infected (its specificity). The code below uses a standard formula to turn the share who tested positive into an estimate of the share who were really infected, and of how many people that is in the district. Move a slider and the code is rewritten and rerun.

Sliders: Tested positive (after age–sex reweighting) (31.3%); Sensitivity: positives the test catches (91.5%); Specificity: negatives the test gets right (93.5%).

Results shown: estimated share infected; estimated people infected in the district. With the paper's values: 29.2% and about 126,000 people.

## Quiz

### 1 · The study

1. How were households chosen?
    - People volunteered
    - **At random** (correct)
    - Only homes with sick people
    - By the health ministry
    - Feedback: Households were chosen at random, so the results can speak for the whole district.
2. How many people were tested? (a number)
    - Accepted answers: 971
    - Feedback: 971 people in 180 households.
3. What kind of test was used?
    - Nose swab
    - **Finger-prick blood test** (correct)
    - Saliva test
    - Chest X-ray
    - Feedback: A finger-prick test for antibodies, done at home.

### 2 · The main result

1. About what share of people had antibodies?
    - 9%
    - **29%** (correct)
    - 64%
    - 90%
    - Feedback: After adjusting for test accuracy, about 29% had antibodies.
2. What did having antibodies mean here?
    - They were ill at the time
    - **They had been infected at some point** (correct)
    - They had been vaccinated
    - They could never catch it again
    - Feedback: Antibodies show a past infection. Vaccines were not yet available in Cameroon in late 2020.
3. Most people with antibodies said they had no ____.
    - Accepted answers: symptoms, symptom
    - Feedback: 64% of people with antibodies reported no symptoms.
4. Why were official case counts so much lower?
    - The virus was not there
    - **Few people were tested** (correct)
    - The antibody test was wrong
    - People refused to answer
    - Feedback: The authors say the gap most likely points to too little testing.

### 3 · Test accuracy

1. Match each term with its meaning.
    - Antibody: A protein the body makes to fight an infection. It can stay in the blood for months afterwards.
    - Seroprevalence: The share of people whose blood shows antibodies, meaning past infection.
    - Sensitivity: How often a test is positive in people who really were infected.
    - Specificity: How often a test is negative in people who were not infected.
    - Feedback: These four ideas explain how the survey turned test results into an estimate.
2. About 31% tested positive, but the final estimate is 29%. Why lower?
    - **Some positive results were false positives** (correct)
    - Some people were tested twice
    - Children were left out
    - Rounding
    - Feedback: No test is perfect. Correcting for false positives brings the estimate down.
3. If the test gave more false positives (lower specificity), the corrected estimate would be…
    - Higher
    - **Lower** (correct)
    - Unchanged
    - Feedback: More false positives means more of the positives must be discounted. Try it in the interactive simulation.

## Flashcards

| Term | Definition |
|---|---|
| Antibody | A protein the body makes to fight an infection. It can stay in the blood for months afterwards. |
| Seroprevalence | The share of people whose blood shows antibodies, meaning past infection. |
| Sensitivity | How often a test is positive in people who really were infected. |
| Specificity | How often a test is negative in people who were not infected. |
| IgG | A type of antibody that appears a few weeks after infection and lasts for months. |
| Asymptomatic | Infected but without any symptoms. |
| Random sample | People chosen by chance, so the results can speak for the whole area. |
| Official case counts | Infections confirmed by a test and reported to the health ministry. |
| Under-reporting | When official counts miss many infections, often because few people get tested. |
| Confidence interval | The range the true value most likely falls in. A wider range means less certainty. |
| Adjusted estimate | A result corrected so the sample matches the district's age and sex mix, allowing for test errors. |
| Odds ratio | How much more likely one group is to have antibodies than another. 1.6 means 1.6 times the odds. |
| Risk factor | A trait linked to a higher chance of infection, such as living in a large household. |

## Slides

### Slide 1: COVID-19 antibodies in Yaoundé

Key findings from a 2020 door-to-door survey

Nwosu et al., Nature Communications, 2021


### Slide 2: Why this study?

- Cameroon reported few COVID-19 cases in 2020
- But few people were being tested
- Antibody tests show past infection, even without symptoms
- Question: how many people had really been infected?

### Slide 3: What they did

- Visited 180 randomly chosen households in the Cité Verte health district
- Tested 971 people aged 5 to 80
- Finger-prick antibody test, at home
- October to November 2020

### Slide 4: Who took part

- 971 people in 180 households
- Median age 26
- 57% women, 43% men
- Most were students, informal workers or traders

### Slide 5: Main finding

**29%**

of people had antibodies to the COVID-19 virus, meaning a past infection


### Slide 6: From test results to an estimate

- 31.1% tested positive
- 31.3% after reweighting to the city's age and sex mix
- 29.2% after correcting for test errors
- The test was checked on 246 blood samples from before the pandemic

### Slide 7: Far more than official counts

- About 322 times the infection rate implied by official case counts
- Roughly 126,000 of the district's 433,000 people infected
- Most likely because few people were tested

### Slide 8: Who was more likely to have antibodies

- Men: 1.6 times the odds of women
- People with obesity (BMI over 30): 1.8 times
- People in households of 6 or more: 1.6 times
- Age differences were not statistically significant

### Slide 9: Symptoms and care

- 64% of people with antibodies had no symptoms
- Most common: fever, cough and headache
- Only 9% of people with antibodies sought health care

### Slide 10: Limitations

- 24% of households declined to take part
- Symptoms were recalled over 7 to 8 months
- The test's sensitivity came from hospital patients, so the true share may be higher

### Slide 11: What it means

- The virus had spread widely, mostly unnoticed
- Most people had still not been infected
- Testing, prevention and vaccines remained important

## Video: narration script

**Slide 1.** COVID-19 antibodies in Yaoundé. Here are the key findings from a door-to-door survey carried out in late 2020.

**Slide 2.** In 2020, Cameroon reported relatively few COVID-19 cases. But few people were being tested. Antibody tests can show a past infection, even in people who never had symptoms. So the question was: how many people had really been infected?

**Slide 3.** The team visited 180 randomly chosen households in the Cité Verte health district of Yaoundé, and tested 971 people aged five to eighty, with a finger-prick antibody test at home, in October and November 2020.

**Slide 4.** The participants had a median age of 26. Fifty-seven percent were women. Most were students, informal workers or traders.

**Slide 5.** The main finding: about 29 percent of people had antibodies to the COVID-19 virus, meaning a past infection.

**Slide 6.** To get there, 31.1 percent tested positive. Reweighting to the city's age and sex mix gave 31.3 percent. Correcting for test errors gave 29.2 percent. The test itself was checked on 246 blood samples from before the pandemic.

**Slide 7.** That is about 322 times the infection rate implied by official case counts. Roughly 126,000 of the district's 433,000 people had been infected, most likely unnoticed because few people were tested.

**Slide 8.** Some groups were more likely to have antibodies: men, with 1.6 times the odds of women; people with obesity, with 1.8 times; and people in households of six or more, with 1.6 times. Differences by age were not statistically significant.

**Slide 9.** Sixty-four percent of people with antibodies had no symptoms. The most common symptoms were fever, cough and headache. Only nine percent sought health care.

**Slide 10.** There are limitations. Twenty-four percent of households declined to take part. Symptoms were recalled over seven to eight months. And the test's sensitivity came from hospital patients, so the true share may be even higher.

**Slide 11.** What it means: the virus had spread widely, mostly unnoticed. But most people had still not been infected, so testing, prevention and vaccines remained important.

## Audio: podcast script

**Alice:** Welcome to Paper Explorer. Today: a door-to-door antibody survey in Yaoundé, Cameroon. Kene, can you set the scene?

**Kene:** Sure. By late 2020, Cameroon had reported relatively few COVID-19 cases. But very few people were being tested, so nobody really knew how far the virus had spread.

**Alice:** So how do you find out?

**Kene:** You look for antibodies. They show that someone was infected in the past, even if they never felt sick. In October and November 2020, a team visited 180 randomly chosen households in the Cité Verte health district and tested 971 people with a finger-prick test.

**Alice:** And what did they find?

**Kene:** About 29 percent had antibodies.

**Alice:** Almost a third of people!

**Kene:** Yes. That's roughly 322 times more than the country's official case counts suggested at the time.

**Alice:** Why such a big gap?

**Kene:** Most likely because so few people were tested. And most infections went unnoticed: 64 percent of people with antibodies said they'd had no symptoms at all.

**Alice:** Was it the same for everyone?

**Kene:** Not quite. Men, people with obesity, and people living in households of six or more were more likely to have antibodies.

**Alice:** And how sure can we be about that 29 percent?

**Kene:** The raw result was a bit higher, about 31 percent. But tests make mistakes, so the team adjusted for that, using a check of the test on blood samples from before the pandemic. That brought it down to 29.

**Alice:** So what's the takeaway?

**Kene:** The virus had spread far more widely than the official numbers showed. But most people still hadn't been infected, so testing, prevention and vaccines still mattered.

**Alice:** Thanks, Kene. You can explore the data yourself on this page.

## Source

Nwosu, K., Fokam, J., Wanda, F., Mama, L., Orel, E., Ray, N., Meke, J., Tassegning, A., Takou, D., Mimbe, E., Stoll, B., Guillebert, J., Comte, E., Keiser, O., & Ciaffi, L. (2021). SARS-CoV-2 antibody seroprevalence and associated risk factors in an urban district in Cameroon. *Nature Communications*, 12, 5851. https://doi.org/10.1038/s41467-021-25946-0
