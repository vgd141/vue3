// Challenge code for Task 9

app.component('product-details', {
  props: {
    details: {
      type: Array,
      required: true
    }
  },
  template:
  /*html*/
  `
  <ul>
    <li v-for="detail in details">{{ detail }}</li>
  </ul>
  `


  
})

// End of challenge code for Task 9