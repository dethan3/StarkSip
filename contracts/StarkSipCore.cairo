// StarkSipCore Smart Contract
// A simple tipping contract for StarkSip platform

#[starknet::contract]
mod StarkSipCore {
    use starknet::{ContractAddress, get_caller_address, get_block_timestamp};
    use starknet::storage::{Map, StoragePointerReadAccess, StoragePointerWriteAccess};

    #[storage]
    struct Storage {
        // Mapping from tip_id to Tip struct
        tips: Map<u256, Tip>,
        // Counter for tip IDs
        tip_counter: u256,
        // Mapping from username hash to creator address
        creator_addresses: Map<felt252, ContractAddress>,
        // Contract owner
        owner: ContractAddress,
    }

    #[derive(Drop, Serde, starknet::Store)]
    struct Tip {
        tip_id: u256,
        creator: ContractAddress,
        supporter: ContractAddress,
        amount: u256,
        token: ContractAddress,
        message_hash: felt252,
        timestamp: u64,
        refunded: bool,
    }

    #[event]
    #[derive(Drop, starknet::Event)]
    enum Event {
        TipCreated: TipCreated,
        TipRefunded: TipRefunded,
        CreatorRegistered: CreatorRegistered,
    }

    #[derive(Drop, starknet::Event)]
    struct TipCreated {
        #[key]
        tip_id: u256,
        #[key]
        creator: ContractAddress,
        #[key]
        supporter: ContractAddress,
        amount: u256,
        token: ContractAddress,
        message_hash: felt252,
        timestamp: u64,
    }

    #[derive(Drop, starknet::Event)]
    struct TipRefunded {
        #[key]
        tip_id: u256,
        #[key]
        refunder: ContractAddress,
    }

    #[derive(Drop, starknet::Event)]
    struct CreatorRegistered {
        #[key]
        username_hash: felt252,
        #[key]
        creator: ContractAddress,
    }

    #[constructor]
    fn constructor(ref self: ContractState, owner: ContractAddress) {
        self.owner.write(owner);
        self.tip_counter.write(0);
    }

    #[abi(embed_v0)]
    impl StarkSipCoreImpl of super::IStarkSipCore<ContractState> {
        /// Register a creator with their username hash
        fn register_creator(ref self: ContractState, username_hash: felt252) {
            let caller = get_caller_address();
            
            // Check if username is already taken
            let existing = self.creator_addresses.read(username_hash);
            assert(existing.is_zero(), 'Username already taken');
            
            // Register creator
            self.creator_addresses.write(username_hash, caller);
            
            // Emit event
            self.emit(CreatorRegistered { username_hash, creator: caller });
        }

        /// Create a new tip
        fn create_tip(
            ref self: ContractState,
            creator: ContractAddress,
            amount: u256,
            token: ContractAddress,
            message_hash: felt252
        ) -> u256 {
            let supporter = get_caller_address();
            let timestamp = get_block_timestamp();
            
            // Increment tip counter
            let current_id = self.tip_counter.read();
            let tip_id = current_id + 1;
            self.tip_counter.write(tip_id);
            
            // Create tip struct
            let tip = Tip {
                tip_id,
                creator,
                supporter,
                amount,
                token,
                message_hash,
                timestamp,
                refunded: false,
            };
            
            // Store tip
            self.tips.write(tip_id, tip);
            
            // Emit event
            self.emit(TipCreated {
                tip_id,
                creator,
                supporter,
                amount,
                token,
                message_hash,
                timestamp,
            });
            
            // TODO: Transfer tokens from supporter to creator
            // This requires ERC20 integration
            
            tip_id
        }

        /// Refund a tip (can be called by creator or supporter)
        fn refund_tip(ref self: ContractState, tip_id: u256) {
            let caller = get_caller_address();
            let mut tip = self.tips.read(tip_id);
            
            // Verify tip exists
            assert(tip.tip_id == tip_id, 'Tip does not exist');
            
            // Verify not already refunded
            assert(!tip.refunded, 'Tip already refunded');
            
            // Verify caller is creator or supporter
            assert(
                caller == tip.creator || caller == tip.supporter,
                'Not authorized to refund'
            );
            
            // Mark as refunded
            tip.refunded = true;
            self.tips.write(tip_id, tip);
            
            // Emit event
            self.emit(TipRefunded { tip_id, refunder: caller });
            
            // TODO: Transfer tokens back from creator to supporter
        }

        /// Get tip details
        fn get_tip(self: @ContractState, tip_id: u256) -> Tip {
            self.tips.read(tip_id)
        }

        /// Get total number of tips
        fn get_tip_count(self: @ContractState) -> u256 {
            self.tip_counter.read()
        }

        /// Get creator address by username hash
        fn get_creator(self: @ContractState, username_hash: felt252) -> ContractAddress {
            self.creator_addresses.read(username_hash)
        }
    }
}

#[starknet::interface]
trait IStarkSipCore<TContractState> {
    fn register_creator(ref self: TContractState, username_hash: felt252);
    fn create_tip(
        ref self: TContractState,
        creator: ContractAddress,
        amount: u256,
        token: ContractAddress,
        message_hash: felt252
    ) -> u256;
    fn refund_tip(ref self: TContractState, tip_id: u256);
    fn get_tip(self: @TContractState, tip_id: u256) -> StarkSipCore::Tip;
    fn get_tip_count(self: @TContractState) -> u256;
    fn get_creator(self: @TContractState, username_hash: felt252) -> ContractAddress;
}
