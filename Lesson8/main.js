const app = Vue.createApp({
    data() {
        return {
            product: 'Socks',
            brand: 'Vue Mastery',
            description: 'A pair of socks',
            selectedVariant: 0,
            // image : './assets/images/socks_green.jpg',
            url : 'https://www.bing.com/images/search?q=pair+of+socks',
            // Task 8 Challange code
            onSale : true,
            inventory: 100,
            // inStock: true,
            enabledButton: true,
            details: ['50% cotton', '30% wool', '20% polyester'],
            variants: [
                { id: 2234, color: 'green', image: './assets/images/socks_green.jpg', quantity: 50 },
                { id: 2235, color: 'blue', image: './assets/images/socks_blue.jpg', quantity: 0 }
            ],
            sizes: [
                { id: 1, type: 'S' },
                { id: 2, type: 'M' },
                { id: 3, type: 'L' }
            ],
            cart: 0,
            styles: {
                color: 'red',
                fontSize: '14px'
            },
            outStockImage : './assets/images/out_of_stock.jpg',
            selectedVariant: 0,

            
        }
    },
    methods: {
        addToCart() {
            this.cart += 1
        },

        removeFromCart() {
            this.cart -= 1
        },
        
        // updateImage(variantImage) {
        //     this.image = variantImage
        // },

        updateVariant(index) {
            this.selectedVariant = index
        }

    },

    computed: {
        title() {
            return this.brand + ' ' + this.product
        },

        image() {
            return this.variants[this.selectedVariant].image
        },

        inStock() {
            return this.variants[this.selectedVariant].quantity > 0
        },
        inSale() {
            if (this.onSale) {
                return this.brand + ' ' + this.product + ' is on sale!'
            } else {
                return this.brand + ' ' + this.product + ' is not on sale'
            }
        },
    }
});

