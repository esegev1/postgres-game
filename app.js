import { Client } from 'pg';
const client = new Client();
await client.connect();

import promptSync from 'prompt-sync';
const prompt = promptSync();


/*****************************************
 *         CONNECTION TO POSTGRES_DB
 *****************************************/
const runQueries = async (userAction) => {
    // console.log(`Queries running. userAction: ${userAction}`);

    switch (userAction) {
        case '1':
            await createCustomer();
            break;
        case '2':
            await viewAllCustomers();
            break;
        case '3':
            await updateCustomers();
            break;
        case '4':
            await deleteCustomers();
            break;
        case '5':
            await exit();
            break;
    }
};

/*****************************************
 *           QUERY DEFINITIONS
 *****************************************/
const createCustomer = async () => {

    //prompt user for new customer info
    const customerName = prompt(`What is the Customer's name? `);
    const customerAge = prompt(`What is the Customer's age? `);

    const insertCustomer = `INSERT INTO customers(name, age) VALUES($1, $2) RETURNING *`;
    const values = [customerName, customerAge];

    const res = await client.query(insertCustomer, values)
    console.log(res.rows);


    entryPoint();
};

const viewAllCustomers = async () => {
    console.log(`See all customers below:`);
    console.log(``);

    const viewCustomers = `SELECT * FROM customers`

    const res = await client.query(viewCustomers)
    console.log(res.rows);
    // await client.end()

    entryPoint();

}

const updateCustomers = async () => {
    //prompt user for the cusotmer id and desired updates
    const id = prompt(`What is the Customer's Id? `);

    console.log(``);
    const fields = prompt(`Enter the fields you want to update, comma seperated? `);
    const values = prompt(`Enter the corrosponding values, comma seperated? `);
    console.log(``);

    // console.log(`id: ${id}`);

    const fieldsArr = fields.split(',').map(field => field.trim());
    const valuesArr = values.split(',').map(value => value.trim());


    //create a array with all the fields the user wants to update
    const updateArr = []
    for (let x = 0; x < fieldsArr.length; x++) {
        if (typeof valuesArr[x] === 'string') {
            updateArr.push(`${fieldsArr[x]} = '${valuesArr[x]}'`);
        } else {
            updateArr.push(`${fieldsArr[x]} = ${valuesArr[x]}`);
        }
    }

    //create a string with all the fields the user wants to update
    const updateString = updateArr.join(', ');

    const updateCustomer = `
        UPDATE customers
        SET ${updateString}
        WHERE id = ${id};

    `;

    const res = await client.query(updateCustomer)
    console.log(res.rows);

    entryPoint();
};

const deleteCustomers = async () => {
    //prompt user for the cusotmer id and desired updates
    const id = prompt(`What is the Customer's Id? `);
    // const removeCustomer = await Customer.findByIdAndDelete(id);

    const deleteCustomer = `DELETE FROM customers WHERE id = ${id};`;

    const res = await client.query(deleteCustomer)
    console.log(res.rows);

    console.log(``);
    console.log(`Removed customer id: ${id}`);

    entryPoint();
}

const exit = async () => {
    await client.end();
    console.log('Disconnected from MongoDB');
    console.log(`Goddbye!`)

}


/*****************************************
 *            USER INTERFACE
 *****************************************/
function entryPoint() {

    console.log(``);
    console.log(`You can do the following:`);
    console.log(`   1. Create customer`);
    console.log(`   2. View all customers`);
    console.log(`   3. Update customer`);
    console.log(`   4. Delete customer`);
    console.log(`   5. Quit`);
    console.log(``);

    const userAction = prompt('Enter the number here? ');
    console.log(``);

    runQueries(userAction);

}

console.log(``);
console.log(`Welcome to the CRM-izer 5000`);

entryPoint();