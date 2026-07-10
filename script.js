// ===============================
// SPIKE Prime Bluetooth Connection
// ===============================

let bleDevice = null;
let txCharacteristic = null;

// Pybricks Nordic UART Service
const NUS_SERVICE_UUID =
"6e400001-b5a3-f393-e0a9-e50e24dcca9e";

const NUS_WRITE_UUID =
"6e400002-b5a3-f393-e0a9-e50e24dcca9e";


// Connect button
async function connectHub() {

    try {

        console.log("Searching for hub...");

        bleDevice = await navigator.bluetooth.requestDevice({

            filters: [
                {
                    name: "TEST"
                }
            ],

            optionalServices: [
                NUS_SERVICE_UUID
            ]
        });


        const server =
            await bleDevice.gatt.connect();


        const service =
            await server.getPrimaryService(
                NUS_SERVICE_UUID
            );


        txCharacteristic =
            await service.getCharacteristic(
                NUS_WRITE_UUID
            );


        console.log("Connected to SPIKE Prime!");

        document.getElementById("connect").innerHTML =
        "Connected ✅";


    }

    catch(error) {

        console.log(error);

    }

}


// Send a command to the hub
async function sendCommand(command) {

    if (!txCharacteristic) {
        console.log("Not connected");
        return;
    }


    const data =
        new TextEncoder().encode(command);


    await txCharacteristic.writeValue(data);

    console.log("Sent:", command);

}
