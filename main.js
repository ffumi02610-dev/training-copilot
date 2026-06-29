// 1～6のさいころを一回降って結果を返す関数
function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

consoloe.log('さいころの目は' + rollDice());
