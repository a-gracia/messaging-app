class UserController < ApplicationController
  before_action :authenticate_user!

  def me
    render json: current_user
  end

  def search
    user=User.find_by(email: params[:email])
    unless user==current_user
      render json: user
    else
      render json: nil
    end
  end
end
