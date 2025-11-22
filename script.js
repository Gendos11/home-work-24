console.log("Запускається: script.js")

// #1 — sumArray
function sumArray(numbers) {
  return numbers.reduce((sum, num) => sum + num, 0)
}

// #2 — doubleArrayElements
function doubleArrayElements(numbers) {
  return numbers.map(num => num * 2)
}

// #3 — class SkillsManager
class SkillsManager {
  constructor() {
    this.skills = []
  }

  addSkill(skill) {
    if (typeof skill === 'string' && skill.trim().length >= 2) {
      this.skills.push(skill.trim())
      return skill.trim()
    }
    return null
  }

  getAllSkills() {
    return this.skills
  }
}

// #4 — DateCalculator 
function DateCalculator(initialDate) {
  this.date = new Date(initialDate)

  this.addDays = function(days) {
    this.date.setDate(this.date.getDate() + days)
  }

  this.subtractDays = function(days) {
    this.date.setDate(this.date.getDate() - days)
  }

  this.getResult = function() {
    const year = this.date.getFullYear()
    const month = String(this.date.getMonth() + 1).padStart(2, "0")
    const day = String(this.date.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`
  }
}

// Експорт 
export { sumArray, doubleArrayElements, SkillsManager, DateCalculator }
