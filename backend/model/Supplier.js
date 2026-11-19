const mongoose = require('')

const supplierSchema = mongoose.Schema({
    businessName:{
        type: String,
        require: true,
    },
    name:{
        type: String,
        require: true
    },
    phone:{
        type: String,
        require: true,
        unique: true
    },
    address:{
        type: String,
        default: ''
    },
    note:{
        type: String,
        default: ''
    }
},{
    timestamps: true
})

const Supplier = mongoose.model('supplier',supplierSchema);
module.exports = Supplier;