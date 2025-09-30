const Calculator = ({ x, y }) => {
  return (
    <div>
      <h3>Desafio Extra</h3>
      <h1 id="resultado"></h1>
        <button onClick={()=> document.getElementById("resultado").innerHTML = x + y}>Somar</button>
        <button onClick={()=> document.getElementById("resultado").innerHTML = x - y}>Subtrair</button>
        <button onClick={()=> document.getElementById("resultado").innerHTML = x * y}>Multiplicar</button>
        <button onClick={()=> document.getElementById("resultado").innerHTML = x / y}>Dividir</button>
        
    </div>
  )
}

export default Calculator