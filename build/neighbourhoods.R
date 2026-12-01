# Neighbourhood-level summary for the map (no household locations are published on the page)
d <- read.csv("yaounde_covid/short_dataset/yaounde_covid_en.csv")
pos <- d$igg_result == "Positive"
s <- do.call(rbind, lapply(split(seq_len(nrow(d)), d$neighbourhood), function(i) {
  hh <- tapply(pos[i], d$household_id[i], mean)
  data.frame(neighbourhood = d$neighbourhood[i[1]], n = length(i), households = length(hh),
             positive = sum(pos[i]), pct = round(100 * mean(pos[i]), 1),
             hh_any_pos = sum(hh > 0),
             lat = round(median(d$household_latitude[i], na.rm = TRUE), 3),
             lon = round(median(d$household_longitude[i], na.rm = TRUE), 3))
}))
print(s)
writeLines(jsonlite::toJSON(s, dataframe = "rows", auto_unbox = TRUE), "assets/neighbourhoods.json")
