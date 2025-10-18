import React from 'react';
import Profile from './Profile';
import {connect} from 'react-redux';
import {getStatus, getUserProfile, savePhoto, saveProfile, updateStatus} from '../../redux/profile-reducer';
import {NavigateFunction, useNavigate, useParams} from 'react-router-dom';
import {compose} from 'redux';
import {AppStateType} from '../../redux/redux-store';
import {ProfileType} from '../../types/types';

type MapPropsType = ReturnType<typeof mapStateToProps>;
type DispatchPropsType = {
    getUserProfile: (userId: number) => void;
    getStatus: (userId: number) => void;
    updateStatus: (status: string) => void;
    savePhoto: (file: File) => void;
    saveProfile: (profile: ProfileType) => Promise<any>;
};

type PathParamsType = {
    userId: string;
};

type Routing = {
    navigate: NavigateFunction;
    params: Readonly<Partial<PathParamsType>>;
};

type PropsType = MapPropsType & DispatchPropsType & Routing;

class ProfileContainer extends React.Component<PropsType> {
    refreshProfile() {
        // let userId: number | null = +this.props.match.params.userId;
        let userId: number | null = null;
        if (this.props.params.userId) userId = +this.props.params.userId;
        if (!userId) {
            userId = this.props.authorizedUserId;
            if (!userId) {
                // this.props.history.push('/login');
                this.props.navigate('/login');
            }
        }

        if (!userId) {
            console.error("ID should exists in URI params or in state ('authorizedUserId')");
        } else {
            this.props.getUserProfile(userId);
            this.props.getStatus(userId);
        }
    }

    componentDidMount() {
        this.refreshProfile();
    }

    componentDidUpdate(prevProps: PropsType, prevState: PropsType) {
        if (this.props.params.userId !== prevProps.params.userId) {
            this.refreshProfile();
        }
    }

    componentWillUnmount(): void {}

    render() {
        return (
            <Profile
                {...this.props}
                isOwner={!this.props.params.userId}
                profile={this.props.profile}
                status={this.props.status}
                updateStatus={this.props.updateStatus}
                savePhoto={this.props.savePhoto}
            />
        );
    }
}

let mapStateToProps = (state: AppStateType) => {
    return {
        profile: state.profilePage.profile,
        status: state.profilePage.status,
        authorizedUserId: state.auth.userId,
        isAuth: state.auth.isAuth,
    };
};

const WithRouter: React.FC<PropsType> = (props: PropsType) => {
    const navigate = useNavigate();
    const params = useParams<PathParamsType>();

    return <ProfileContainer {...props} navigate={navigate} params={params} />;
};

export default compose<React.ComponentType>(
    connect(mapStateToProps, {getUserProfile, getStatus, updateStatus, savePhoto, saveProfile})
)(WithRouter);
