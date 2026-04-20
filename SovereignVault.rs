use anchor_lang::prelude::*;
use anchor_spl::token::{self, Token, TokenAccount, Transfer};

declare_id!("ASI_Vault_Sovereign_Ledger_2026_Placeholder_ID");

#[program]
pub mod sovereign_vault {
    use super::*;

    pub fn process_b2b_transaction(ctx: Context<ProcessTransaction>, amount: u64) -> Result<()> {
        let levy_amount = (amount as f64 * 0.04) as u64; // 4% Unified Development Levy
        let net_amount = amount - levy_amount;

        // 1. Transfer the 4% Levy to the National Revenue Service (NRS) Vault
        let cpi_accounts_levy = Transfer {
            from: ctx.accounts.sender_token_account.to_account_info(),
            to: ctx.accounts.nrs_vault_account.to_account_info(),
            authority: ctx.accounts.sender.to_account_info(),
        };
        let cpi_program = ctx.accounts.token_program.to_account_info();
        let cpi_ctx_levy = CpiContext::new(cpi_program.clone(), cpi_accounts_levy);
        token::transfer(cpi_ctx_levy, levy_amount)?;

        // 2. Transfer the Net Amount to the Receiver
        let cpi_accounts_net = Transfer {
            from: ctx.accounts.sender_token_account.to_account_info(),
            to: ctx.accounts.receiver_token_account.to_account_info(),
            authority: ctx.accounts.sender.to_account_info(),
        };
        let cpi_ctx_net = CpiContext::new(cpi_program, cpi_accounts_net);
        token::transfer(cpi_ctx_net, net_amount)?;

        msg!("Sovereign Auto-Levy Applied: {} transferred to NRS Vault", levy_amount);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct ProcessTransaction<'info> {
    #[account(mut)]
    pub sender: Signer<'info>,
    
    #[account(mut)]
    pub sender_token_account: Account<'info, TokenAccount>,
    
    #[account(mut)]
    pub receiver_token_account: Account<'info, TokenAccount>,
    
    #[account(mut)]
    pub nrs_vault_account: Account<'info, TokenAccount>,
    
    pub token_program: Program<'info, Token>,
}
