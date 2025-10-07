const { Schema, model, models } = require('mongoose');

const ScenarioSchema = new Schema({
  scenario_name: { type: String, required: true, unique: true },
  inputs: { type: Schema.Types.Mixed, required: true },
  results: { type: Schema.Types.Mixed, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = models.Scenario || model('Scenario', ScenarioSchema);
