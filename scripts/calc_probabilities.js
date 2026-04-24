const fs = require('fs');
const readline = require('readline');
const path = require('path');

const inputFilePath = path.join(__dirname, '../../Gate Dataset/questions-data/questions-data-new.csv');
const outputFilePath = path.join(__dirname, '../src/data/topic_probabilities.json');

// PRD defined base signals (marks) roughly
// We'll calculate raw frequencies from dataset and apply rules.
const topicWeights = [
  { name: 'Computer Organization & Architecture', weight: 'High', marks: 8 },
  { name: 'Programming & Data Structures', weight: 'High', marks: 12.5 },
  { name: 'Mathematics', weight: 'High', marks: 7 }, // Eng and Discrete combined maybe? Let's just use a baseline
  { name: 'Engineering Mathematics', weight: 'High', marks: 7 },
  { name: 'Discrete Mathematics', weight: 'High', marks: 9 },
  { name: 'Theory of Computation', weight: 'High', marks: 7.5 },
  { name: 'Operating Systems', weight: 'Medium-High', marks: 7.5 },
  { name: 'Computer Networks', weight: 'Medium-High', marks: 7 },
  { name: 'Digital Logic', weight: 'Medium', marks: 5 },
  { name: 'General Aptitude', weight: 'Medium', marks: 15 },
  { name: 'Algorithms', weight: 'High', marks: 9 },
  { name: 'DBMS', weight: 'Medium', marks: 6 }
];

async function calculateProbabilities() {
  const fileStream = fs.createReadStream(inputFilePath);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  const frequencyMap = {};
  let totalCount = 0;
  
  let headerSkipped = false;
  for await (const line of rl) {
    if (!headerSkipped) {
      headerSkipped = true;
      continue;
    }
    const parts = line.split(',');
    if (parts.length > 0) {
      const dbTopic = parts[0].trim();
      if (dbTopic) {
        frequencyMap[dbTopic] = (frequencyMap[dbTopic] || 0) + 1;
        totalCount++;
      }
    }
  }

  // Calculate final probabilities
  // Equation from PRD: Final probability = 0.5 * (raw/total) + 0.3 * (recent) + 0.2 * (avg marks / max marks)
  // Since we don't have recent timestamp in the dataset, we will just use a balanced approach
  // Let's assume all data is uniform over years for dataset
  // Let max masks = 15
  
  const probabilities = [];
  
  for (const [topic, count] of Object.entries(frequencyMap)) {
    const rawFreqRatio = count / totalCount;
    // fallback marks to 7.5 if not found
    const knownWeights = topicWeights.find(tw => tw.name.toLowerCase() === topic.toLowerCase());
    const avgMarks = knownWeights ? knownWeights.marks : 7.5;
    
    // Adjusted formula
    const finalScore = 0.6 * (rawFreqRatio) + 0.4 * (avgMarks / 15);
    
    probabilities.push({
      topic,
      count,
      probability: (finalScore * 100).toFixed(1),
      weight: knownWeights ? knownWeights.weight : 'Medium'
    });
  }
  
  // Normalize so max is 100% or close to it, wait, PRD says scores normalised to 0-100%
  const maxScore = Math.max(...probabilities.map(p => parseFloat(p.probability)));
  
  for (const p of probabilities) {
    p.probability = Math.min(100, Math.max(0, ((parseFloat(p.probability) / maxScore) * 100))).toFixed(0);
  }
  
  probabilities.sort((a, b) => parseFloat(b.probability) - parseFloat(a.probability));

  // ensure directory exists
  const outputDir = path.dirname(outputFilePath);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(outputFilePath, JSON.stringify(probabilities, null, 2));
  console.log('Probabilities generated:', outputFilePath);
}

calculateProbabilities().catch(console.error);
