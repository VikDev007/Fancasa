class FootballMatchModel {
  constructor(id, matchDate, stadium, homeTeam, awayTeam, homeScore, awayScore, scorers = []) {
    this.id = id;
    this.matchDate = matchDate;
    this.stadium = stadium;
    this.homeTeam = homeTeam;
    this.awayTeam = awayTeam;
    this.homeScore = homeScore;
    this.awayScore = awayScore;
    this._scorers = scorers; // prefix with underscore to avoid ESLint unused var warning
  }

  get scorers() {
    return this._scorers;
  }

  static fromJson(json) {
    return new FootballMatchModel(
      json.id,
      json.matchDate,
      json.stadium,
      json.homeTeam,
      json.awayTeam,
      json.homeScore,
      json.awayScore,
      json.scorers || []
    );
  }
}

export default FootballMatchModel;
