swal('Table generator', 'Enter any Num for table:', {
  content: 'input'
})
.then((table) => {
  swal('Table generator', 'Enter any end point for table:', {
    content: 'input'
  })
  .then((endPoint) => {
    document.writeln(`<center> <font face="Broadway" size="7" color="#c099ff"</center>Table of ${table}</font><br><br>`);
    for (let i = 1; i <= endPoint; i++) {
      document.writeln(`<center><b>${table} * ${i} = ${table * i}</b></center><br><br>`);
    }
  });
});
