# Refit the paper's multivariable IgG risk-factor model (logistic GLMM, household random intercepts)
suppressPackageStartupMessages({library(lme4); library(jsonlite)})
d <- read.csv("../yaounde_covid/short_dataset/yaounde_covid_en.csv", na.strings = c("", "NA"))
d$igg <- as.integer(d$igg_result == "Positive")
d$sex <- factor(d$sex, levels = c("Female", "Male"))
d$age_grp <- cut(d$age_years, c(-Inf, 14, 29, 44, 64, Inf), labels = c("5-14", "15-29", "30-44", "45-64", "65+"))
bmi <- d$weight_kg / (d$height_cm / 100)^2
d$bmi_grp <- cut(bmi, c(-Inf, 18.5, 25, 30, Inf), right = FALSE,
                 labels = c("<18.5", "18.5-24.9", "25-29.9", "30+"))
d$bmi_grp <- relevel(d$bmi_grp, "18.5-24.9")
hh <- d$n_household_aged_15plus + d$n_household_under15
d$hh_grp <- relevel(cut(hh, c(-Inf, 2, 5, Inf), labels = c("1-2", "3-5", "6+")), "3-5")
ed <- d$education; ed[ed %in% c("No response")] <- NA
ed[ed %in% c("Doctorate")] <- "University"   # tiny group merged
ed[ed %in% c("Other")] <- NA
d$edu <- relevel(factor(ed), "Secondary")
d$contact_case <- relevel(factor(d$contact_covid_case_since_mar2020), "No")
d$contact_trav <- relevel(factor(d$contact_intl_traveller_since_mar2020), "No")
vars <- c("igg","sex","age_grp","bmi_grp","hh_grp","edu","contact_case","contact_trav","household_id")
m <- d[complete.cases(d[, vars]), vars]
cat("n used:", nrow(m), "\n"); print(table(m$hh_grp)); print(table(m$edu))
fit <- glmer(igg ~ sex + age_grp + bmi_grp + hh_grp + edu + contact_case + contact_trav + (1 | household_id),
             data = m, family = binomial, control = glmerControl(optimizer = "bobyqa"))
b <- fixef(fit); V <- as.matrix(vcov(fit)); se <- sqrt(diag(V))
or <- cbind(OR = exp(b), lo = exp(b - 1.96 * se), hi = exp(b + 1.96 * se))
print(round(or, 2)); cat("household RE sd:", attr(VarCorr(fit)$household_id, "stddev"), "\n")
# Same model ignoring households (ordinary logistic regression), for the comparison chart
fit0 <- glm(igg ~ sex + age_grp + bmi_grp + hh_grp + edu + contact_case + contact_trav, data = m, family = binomial)
b0 <- coef(fit0); se0 <- sqrt(diag(vcov(fit0)))
print(round(cbind(se_glmer = se, se_glm = se0[names(se)], ratio = se / se0[names(se)]), 3))
write_json(list(n = nrow(m), n_households = length(unique(m$household_id)),
                coef = as.list(b), vcov = unname(V), names = names(b),
                glm_coef = as.list(b0), glm_se = as.list(se0),
                re_sd = unname(attr(VarCorr(fit)$household_id, "stddev"))),
           "../assets/risk_model.json", digits = 8, auto_unbox = TRUE)
